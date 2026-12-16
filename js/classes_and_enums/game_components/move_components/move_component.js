import { Character } from "../character.js";

/**
 * An aspect of the composition of a move's effects
 */
export class MoveComponent{
    /**
    * @enum {number} The different kinds of targets moves can have
    */
    static TargetType = Object.freeze({
        SELF: 0,
        OPPONENT: 1,
        ALL: 2,
    });

    /**
     * The kind of target the component is targeting
     * @type {Number}
     */
    #targetType;

    /**
     * The amount of mana it costs for the component to work
     */
    #manaCost;


    /**
     * Returns the target that the component is moving towards
     */
    get targetType(){
        return this.#targetType;
    }

    /**
     * Returns how much mana it costs for a particular component
     */
    get manaCost(){
        return this.#manaCost;
    }


    /**
     * Defines a component to a move
     * @param {Number} manaCost The amount of mana the move costs
     * @param {Number} targetType The kind of tharget the move component is going for
     */
    constructor(targetType, manaCost){
        this.#targetType = targetType;
        this.#manaCost = manaCost;
    }



    /**
     * Applies the component to the target
     * @param {Array<Character>} targets The targets to be effected
     * @param {Character} user The user making the move happen
     */
    apply(targets, user){}
}