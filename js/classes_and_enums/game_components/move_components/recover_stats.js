import { MoveComponent } from "../move_components/move_component.js";
import { Character } from "../character.js";

/**
 * A component involving recovering stats during battle
 */
export class RecoverStats extends MoveComponent{
    /**
     * What kind of recovery is being done
     * @enum {number}
     */
    static DegreeType = Object.freeze({
        FLAT: 0,
        PERCENTAGE: 1,
    });

    /**
     * The kind of stats that can be recovered
     */
    static RecoveredStat = Object.freeze({
        MANA: 0,
        HEALTH: 1,
    })

    /**
     * The degree of how much the component is recovering
     * @type {number}
     */
    #degree;

    /**
     * Whether or not the the component will go by a particular amount of a stat or a percentage
     * @type {Number}
     */
    #degreeType;

    /**
     * The stat that'll be recovered
     * @type {Number}
     */
    #recoveringStat;


    /**
     * Defines the recover stats
     * @param {Number} targetType the kind of target
     * @param {Number} manaCost The amount of mana needed to make the mvoe occur
     * @param {Number} degree The degree to which the move will replenish the stats
     * @param {Number} degreeType The kind of value to look for.
     * @param {Number} recoveringStat the stat the the move will increase
     */
    constructor(targetType, manaCost, degree, degreeType, recoveringStat){
        super(targetType, manaCost);
        this.#degree = degree;
        this.#degreeType = degreeType;
        this.#recoveringStat = recoveringStat;
    }

    /**
     * Returns the amount of degree an attack does
     */
    get degree(){
        return this.#degree;
    }

    /**
     * Applies degree to each of the characters effected by the attack
     * @param {Array<Character>} targets All of the characters to be effected by the attack
     * @param {Character} user The character the attack is coming from
     */
    apply(targets, user){
        for (const target of targets){
            this.#recoverStat(target);
        } 
    }

    /**
     * Recovers the stat of a character
     * @param {Character} target The target to have its stats recovered
     */
    #recoverStat(target){
        if (this.#recoveringStat === RecoverStats.RecoveredStat.HEALTH){
            if (this.#degreeType === RecoverStats.DegreeType.FLAT){
                target.giveHealth(this.#degree);
            }
            else{
                let healthRecovered = target.maxHealthPoints * this.#degree;
                
                target.giveHealth(healthRecovered);
            }
        }
        else{
            if (this.#degreeType === RecoverStats.DegreeType.FLAT){
                target.giveMana(this.#degree);
            }
            else{
                let manaRecovered = target.maxMana * this.#degree;
                
                target.giveMana(manaRecovered);
            }
        }
    }
}