import {MoveComponent} from "../move_components/move_component.js";
import { Character } from "../character.js";

// A move meant to provide some kind of buff to a certain stat
export class BuffDebuff extends MoveComponent{
    /**
     * The different stats that the move can buff
     * @enum {number}
     */
    static EffectingStat = Object.freeze({
        DEFENSE: 0,
        ATTACK: 1,
    });

    /**
     * The stat being effected
     * 
     * @type {EffectingStat}
     */
    #effectingStat;

    /**
     * The percentage of a stat buff/debuff is getting taken away
     * 
     * @type {number}
     */
    #percentage;

    /**
     * Dictates what the stat should be 
     * @param {Number} manaCost The amount of mana it costs for a move's component to occur
     * @param {Number} targetType The kind of target the move will be making
     * @param {EffectingStat} effectingStat The stat that's being effected
     * @param {Number} percentage The percentage (positive or negative) thats being added to the 
     * stat
     */
    constructor(targetType, manaCost, effectingStat, percentage){
        super(targetType, manaCost);

        this.#effectingStat = effectingStat;
        this.#percentage = percentage;
    }

    //#region BD Getters
    get effectingStat(){
        return this.#effectingStat;
    }

    get percentage(){
        return this.#percentage;
    }
    //#endregion

    /**
     * Applies a stat effect to a character
     * @param {Array<Character>} targets The set of targets the component is effecting
     * @param {Character} user The one making the move happen
     */
    apply(targets, user){
        targets.forEach(target => {
            target.addStatBuff(this.#effectingStat, this.#percentage);
        });
    }
}