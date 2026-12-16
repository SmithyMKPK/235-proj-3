import { MoveComponent } from "../move_components/move_component.js";
import { Character } from "../character.js";

/**
 * A component of a move meant to harm a target
 */
export class Attack extends MoveComponent{
    /**
     * The amount of damage, whether to the max health or current health, the attack makes
     * @type {number}
     */
    #damage;

    /**
     * The kind of damage the attack will take
     * @type {AttackType}
     */
    #attackType;

    /**
     * What kind of damage is being done
     * @enum {number}
     */
    static AttackType = Object.freeze({
        FLAT: 0,
        PERCENTAGE: 1,
    })

    /**
     * Defines the attack
     * @param {Number} targetType the kind of target
     * @param {Number} manaCost The amount of mana needed to make the mvoe occur
     * @param {Number} damage The amount of damage the move will 
     * @param {AttackType} attackType The kind of damage the attack is taking 
     */
    constructor(targetType, manaCost, damage, attackType){
        super(targetType, manaCost);
        this.#damage = damage;
        this.#attackType = attackType;
    }

    /**
     * Returns the amount of damage an attack does
     */
    get damage(){
        return this.#damage;
    }

    /**
     * Applies damage to each of the characters effected by the attack
     * @param {Array<Character>} targets All of the characters to be effected by the attack
     * @param {Character} user The character the attack is coming from
     */
    apply(targets, user){
        for (const target of targets){
            this.#calculateDamage(target, user);
        } 
    }

    /**
     * Calculates and applies the damage to a target
     * @param {Character} target The current character that's getting hit by the attack
     * @param {Character} user The character that's casting the attack
     */
    #calculateDamage(target, user){
        let userAttackBuffPercentage = user.attackBuffPercentage;
        let targetDefenseBuffPercentage = target.defenseBuffPercentage;
        let unroundedDamage = 0.;
        let randomAttackModifier = Math.random() * (1.10 - 0.95) + 0.95;

        switch (this.#attackType){
            case Attack.AttackType.FLAT:
                unroundedDamage = ((this.#damage * userAttackBuffPercentage) / 
                    (targetDefenseBuffPercentage) * randomAttackModifier);
                break;
            case Attack.AttackType.PERCENTAGE:
                unroundedDamage = (((this.#damage * target.maxHealthPoints) * 
                    userAttackBuffPercentage) / targetDefenseBuffPercentage) 
                    * randomAttackModifier;
                break;
        }

        let roundedDamage = Math.round(unroundedDamage);
        target.takeDamage(roundedDamage);
    }
}