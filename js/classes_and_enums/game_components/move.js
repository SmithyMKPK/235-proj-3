import { MoveComponent } from "../game_components/move_components/move_component.js";
import { Character } from "../game_components/character.js";
import { BattleState } from "../singletons/battle_state.js"

/**
 * An action a character can take while its their turn
 */
export class Move{
    /**
     * The name of the move
     */
    #name;

    /**
     * A way to describe what a move entails
     */
    #description;

    /**
     * The maximum number of turns the move will be on cooldown for
     */
    #defaultTurnCooldown;

    /**
     * The current number of turns the move is on cooldown for 
     */
    #currentTurnCooldown;

    /**
     * The amount of mana the move costs
     */
    #manaCost = 0;

    /**
     * Whether or not the move effects the user
     */
    #effectsSelf;

    /**
     * Whether or not the move effects the target
     */
    #effectsOpponent;

    /**
     * The components that make up the move
     */
    #components


    /**
     * Creates an instance of a move
     * @param {String} name The name of the move
     * @param {String} description Describes what the move is
     * @param {Number} turnCooldown The maximum turns the move will be on cooldown for
     * @param {Array<MoveComponent>} components A list of aspects that make up a move 
     */
    constructor(name, description, turnCooldown, components){
        this.#name = name;
        this.#description = description;
        this.#defaultTurnCooldown = turnCooldown;
        this.#currentTurnCooldown = 0;
        this.#components = components;
        this.#effectsSelf = false;
        this.#effectsOpponent = false;

        this.#setInitialManaCost();
    }

    //#region Getters
    /**
     * Returns the name of the move
     */
    get name(){
        return this.#name;
    }

    /**
     * Returns the description of the move
     */
    get description(){
        return this.#description;
    }

    /**
     * Returns the amount of mana the move costs
     */
    get manaCost(){
        return this.#manaCost;
    }

    /**
     * Returns whether or not the move effects the user any any way
     */
    get effectsSelf(){
        return this.#effectsSelf;
    }

    /**
     * Returns whether or not the move effects the opponent in any way
     */
    get effectsOpponents(){
        return this.#effectsOpponent;
    }

    /**
     * Returns the highest cooldown the move will have
     */
    get turnCooldown(){
        return this.#defaultTurnCooldown
    }
    //#endregion

    //#region Utility Methods
    /**
     * Checks whether or not a move is on cooldown
     * @returns Whether or not the move is on cooldown
     */
    isOnCooldown(){
        return this.#currentTurnCooldown > 0;
    }

    /**
     * Sets the move's cooldown to zero, making it ready to be used again
     */
    reset(){
        this.#currentTurnCooldown = 0;
    }

    /**
     * Reduces the cooldown of the move by one turn
     */
    decrementCooldown(){
        this.#currentTurnCooldown = Math.max(0, this.#currentTurnCooldown - 1);
    }

    /**
     * Sets the move to be on cooldown
     */
    #setCooldown(){
        this.#currentTurnCooldown = this.#defaultTurnCooldown;
    }

    /**
     * Accumulates the mana it costs to make a move and sets it to the overall mana cost pool
     */
    #setInitialManaCost(){
        let manaCost = 0;

        for (const component of this.#components){
            manaCost += component.manaCost;
        }

        this.#manaCost = manaCost;
    }

    /**
     * Applies the move's effects to a group of targets
     * @param {Character} user The character making the attack
     */
    use(user){
        user.takeMana(this.#manaCost);
        this.#setCooldown();

        for (const component of this.#components){
            component.apply(BattleState.instance.getTargets(user, component.targetType), user);
        }
    }

    /**
     * Makes a different unaffiliated version of the current move object
     * @returns A fresh new copy of the move
     */
    clone(){
        // Note that components doesn't need to be copied since it never changes during runtime and is just purely data
        return new Move(this.#name, this.#description, this.#defaultTurnCooldown, this.#components);
    }
    //#endregion

}