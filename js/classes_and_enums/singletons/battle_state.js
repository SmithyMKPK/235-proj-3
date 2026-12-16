import { Character } from "../game_components/character.js";
import { MoveComponent } from "../game_components/move_components/move_component.js";
import { Singleton } from "../singletons/singleton.js"

/**
 * The constant state that tracks what's going on in a battle
 */
export class BattleState extends Singleton{
    /**
     * A reference to player one's selected character
     * @type {Character | null}
     */
    #playerOneCharacter;

    /**
     * A reference to player two's selected character
     * @type {Character | null}
     */
    #playerTwoCharacter;

    /**
     * The character who's turn it is currently
     * @type {Character | null}
     */
    #currentCharacterTurn;

    /**
     * The victor of the battle
     * @type {Character | null}
     */
    #winner;

    /**
     * The object the state uses to announce things to scenes
     * @type {EventTarget}
     */
    #events;

    

    /**
     * A detailed list of the states that the 
     * 
     * @enum {String}
     */
    static Events = Object.freeze({
        /**
         * The battle has concluded
         */
        BATTLE_OVER: "battleover",
    })

    /** 
     * Gets the instance of the battle state
     * @returns {BattleState} */
    static get instance() {
        return /** @type {BattleState} */ (super.instance); // NOTE: The type casting is being done so that CheckJS doesn't get angy.
    }

    /**
     * Returns the reference of the first player's character 
     */
    get playerOneCharacter(){
        return this.#playerOneCharacter;
    }

    /**
     * Returns the reference of the second player's character
     */
    get playerTwoCharacter(){
        return this.#playerTwoCharacter;
    }

    /**
     * Returns the character who's turn it is currently
     */
    get currentCharacterTurn(){
        return this.#currentCharacterTurn;
    }

    /**
     * Returns the winner of the battle
     * 
     */
    get winner(){
        return this.#winner;
    }

    /**
     * Gets which player is choosing a character
     * @returns {1 | 2 | -1} -1 when both are chosen
     */
    get selectingPlayer(){
        if (!this.#playerOneCharacter){
            return 1;
        }
        if (!this.#playerTwoCharacter){
            return 2;
        }

        return -1;
    }


    constructor(){
        super();
        this.#playerOneCharacter = null;
        this.#playerTwoCharacter = null;
        this.#currentCharacterTurn = null;
        this.#winner = null;
        this.#events = new EventTarget;
    }


    /**
     * Resets the state of the battle, ensuring everything can properly start from nothing
     */
    resetState(){
        this.#playerOneCharacter = null;
        this.#playerTwoCharacter = null;
        this.#currentCharacterTurn = null;
        this.#winner = null;
    }

    /**
     * Builds a copy of the character reference provided to a given character
     * @param {boolean} isCharacterOne Whether or not the first player is the one in the 
     * @param {Character} characterRef The reference to the character being set
     */
    createCharacterInstance(isCharacterOne, characterRef){
        let clone = characterRef.clone();

        if (isCharacterOne){
            this.#playerOneCharacter = clone;
        }
        else{
            this.#playerTwoCharacter = clone;
        }
    }

    /**
     * Randomly determines who goes first in a battle
     */
    startBattle(){
        let randomValue = Math.floor(Math.random()) + 1;

        if (randomValue){
            this.#currentCharacterTurn = this.#playerOneCharacter;
        }
        else{
            this.#currentCharacterTurn = this.#playerTwoCharacter;
        }
    }

    /**
     * Moves onto the next turn during the battle
     */
    nextTurn(){
        if (this.isBattleOver()){
            this.#determineWinner();
            
            this.#events.dispatchEvent(new Event(BattleState.Events.BATTLE_OVER));
            return;
        }

        if (this.#currentCharacterTurn === this.#playerOneCharacter){
            this.#currentCharacterTurn = this.#playerTwoCharacter;
        }
        else{
            this.#currentCharacterTurn = this.#playerOneCharacter;
        }

        this.#currentCharacterTurn?.decrementMoveCooldowns();
    }
    
    /**
     * Plays a move for a character, then moves the battle to the next turn
     * @param {Character} user The character making the move
     * @param {import("../game_components/move.js").Move} move The move being made
     * @returns {boolean} Whether the move was actually played
     */
    executeMove(user, move){
        if (this.isBattleOver() || user !== this.#currentCharacterTurn){
            return false;
        }

        if (!user.validMoves.includes(move)){
            return false;
        }

        move.use(user);
        this.nextTurn();

        return true;
    }

    /**
     * Gets all of the targets relevant to a move's target type
     * @param {Character} user 
     * @param {Number} targetType 
     * @returns {Array<Character>} the characters who the move is for
     */
    getTargets(user, targetType){
        let opponent;

        if (user === this.#playerOneCharacter){
            opponent = this.#playerTwoCharacter;
        }
        else{
            opponent = this.#playerOneCharacter;
        }

        if (!opponent){
            console.warn("getTargets() was called before both characters were chosen. Returning an empty array")
            return [];
        }

        switch (targetType){
            case MoveComponent.TargetType.SELF:
                return [user];
            case MoveComponent.TargetType.OPPONENT:
                return [opponent];
            case MoveComponent.TargetType.ALL:
                return [user, opponent];
            default:
                console.warn("How the heck did this not return anything else? Returning a blank array");
                return [];
        }
    }

    /**
     * Listens for something happening in the battle
     * @param {string} type One of BattleState.Events
     * @param {EventListener} listener What to run when it happens
     */
    addEventListener(type, listener){
        this.#events.addEventListener(type, listener);
    }

    /**
     * Stops listening for something in the battle
     * @param {string} type
     * @param {EventListener} listener
     */
    removeEventListener(type, listener){
        this.#events.removeEventListener(type, listener);
    }

    /**
     * Determines wheter a battle is over
     * @returns {boolean} Whether or not any of the characters have reached zero health
     */
    isBattleOver(){
        return this.#playerOneCharacter?.currentHealthPoints === 0 || 
            this.#playerTwoCharacter?.currentHealthPoints === 0;
    }

    /**
     * Determines the winner of the battle after the battle is over
     * @returns 
     */
    #determineWinner(){
        if (this.#playerOneCharacter?.currentHealthPoints === 0 && 
            this.#playerTwoCharacter?.currentHealthPoints === 0){
                return; // Return is used here to keep the winner null, as there was a tie
        }
        if (this.#playerOneCharacter?.currentHealthPoints === 0){
            this.#winner = this.#playerTwoCharacter;
        }
        else{
            this.#winner = this.#playerOneCharacter;
        }
    }
}