import { Move } from "../game_components/move.js"
import { BuffDebuff } from "../game_components/move_components/buff_defbuff.js";

/**
 * Everything that makes up a fighter in the game
 */
export class Character{
    /**
     * The name of the character
     */
    #name;

    /**
     * The max health points the character should have
     */
    #maxHealthPoints;

    /**
     * The current health points the character has
     */
    #currentHealthPoints;

    /**
     * The max mana the character should have
     */
    #maxMana;

    /**
     * The current mana the character has
     */
    #currentMana;

    /**
     * The moves the character has
     */
    #moves;

    /**
     * The loose damage the character will deal with addition to their base damage
     */
    #attackBuffPercentage;
    
    /**
     * The damage the character may nullify or amplify 
     */
    #defenseBuffPercentage;

    /**
     * The file name ID of the character
     */
    #id;


    /**
     * Adds everything to build the character
     * @param {String} name The name of the character
     * @param {Number} healthPoints The max health of the character
     * @param {Number} mana The max mana of the character
     * @param {Array<Move>} moves The moves the character has
     * @param {String} id The file ID of the character
     */
    constructor(name, healthPoints, mana, moves, id){
        this.#name = name;
        this.#maxHealthPoints = healthPoints;
        this.#currentHealthPoints = this.#maxHealthPoints;
        this.#maxMana = mana;
        this.#currentMana = this.#maxMana;
        this.#moves = moves;
        this.#id = id;
        this.#attackBuffPercentage = 1.;
        this.#defenseBuffPercentage = 1.;
    }

    //#region Getters
    /**
     * Returns the name of the character
     */
    get name(){
        return this.#name;
    }

    /**
     * Returns the id of the character
     */
    get id(){
        return this.#id;
    }

    /**
     * Returns the max health points the character has
     */
    get maxHealthPoints(){
        return this.#maxHealthPoints
    }

    /**
     * Returns the number of health points the character has
     */
    get currentHealthPoints(){
        return this.#currentHealthPoints;
    }

    /**
     * Returns the max mana the character can have
     */
    get maxMana(){
        return this.#maxMana;
    }

    /**
     * Returns The amount of mana a character has left
     */
    get currentMana(){
        return this.#currentMana;
    }

    /**
     * Returns a copy of the moves the character has
     * @type {Array<Move>}
     */
    get moves(){
        return this.#moves.slice();
    }

    /**
     * Returns the amplified damage the character gives
     */
    get attackBuffPercentage(){
        return this.#attackBuffPercentage;
    }

    /**
     * Returns the percentage of incoming damage the character negates
     */
    get defenseBuffPercentage(){
        return this.#defenseBuffPercentage;
    }

    /**
     * Returns the moves that the character can use at their current turn
     * @type {Array<Move>}
     */
    get validMoves(){
        return this.#moves.filter(move =>
            !move.isOnCooldown() && move.manaCost <= this.currentMana
        );
    }

    /**
     * Returns the bundle name for the character
     */
    get bundleName(){
        return `character-${this.name}`;
    }
    //#endregion

    //#region Utility Methods
    /**
     * Removes a particular amount of damage from a user
     * @param {Number} howMuch The amount of damage being taken as an integer
     */
    takeDamage(howMuch){
        this.#currentHealthPoints = Math.max(0, this.#currentHealthPoints -= howMuch);
    }

    /**
     * Recovers a particular amount of health to the user
     * @param {Number} howMuch The amount of damage being returned as an integer
     */
    giveHealth(howMuch){
        this.#currentHealthPoints = Math.min(this.#currentHealthPoints += howMuch, this.#maxHealthPoints);
    }

    /**
     * Removes a set amount of mana from a character
     * @param {Number} howMuch The amount of mana being taken as an integer
     */
    takeMana(howMuch){
        this.#currentMana = Math.max(0, this.#currentMana -= howMuch);
    }

    /**
     * Recovers an amount of mana to the user
     * @param {Number} howMuch The amount of mana being returned as an integer
     */
    giveMana(howMuch){
        this.#currentMana = Math.min(this.#currentMana += howMuch, this.#maxMana);
    }

    /**
     * Reduces the cooldowns for all of the character's moves by one
     */
    decrementMoveCooldowns(){
        for (const move of this.#moves){
            move.decrementCooldown();
        }
    }

    /**
     * Applies a buff or a debuff to a particular stat
     * @param {number} effectingStat The stat being altered
     * @param {number} percentage The degree the number is being effected by
     */
    addStatBuff(effectingStat, percentage){
        switch (effectingStat){
            case BuffDebuff.EffectingStat.ATTACK:
                this.#attackBuffPercentage += Math.min(Math.max(percentage, 0.1), 2.0);
                break;
            case BuffDebuff.EffectingStat.DEFENSE:
                this.#defenseBuffPercentage += Math.min(Math.max(percentage, 0.1), 2.0);
                break;
        }
    }

    /**
     * Creates a copy of this character with a fresh battle state
     * @returns {Character} a character with the same moves with a reset battle state
     */
    clone(){
        // Note that a clone is returned this way because private fields cant be copied through normal means
        return new Character(this.#name, this.#maxHealthPoints, this.#maxMana, this.#moves.map(move => move.clone()), this.#id);
    }
    //#endregion
}