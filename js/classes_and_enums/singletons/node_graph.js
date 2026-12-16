import { Singleton } from "../singletons/singleton.js"
import { FocusNode } from "../ui_elements/focus_node.js";
/**
 * A container for the active node and the resulting expanded tree, to act upon
 */
export class NodeGraph extends Singleton{
    /**
     * @type {FocusNode | null} The node being actively focused on
     */
    #currentNode;

    /**
     * @type {Array<FocusNode>} The nodes that was last being used
     */
    #previousNodeHistory;

    
    /** 
     * Gets the instance of the node graph
     * @returns {NodeGraph} */
    static get instance() {
        return /** @type {NodeGraph} */ (super.instance); // NOTE: The type casting is being done so that CheckJS doesn't get angy.
    }


    /**
     * Initializes the references of all of the prior nodes 
     */
    constructor(){
        super();
        this.#currentNode = null;
        this.#previousNodeHistory = [];
    }


    /**
     * Sets a current node to be a given value
     * @param {FocusNode} toWhat The node to be swapped out for a 
     * @returns {void}
     */
    set currentNode(toWhat){
        if (this.#currentNode){
            this.#currentNode.focused = false;
            this.#previousNodeHistory.push(this.#currentNode);
        }

        this.#currentNode = toWhat;
        this.#currentNode.focused = true;
    }

    /**
     * Gets a reference of the current node being focused on
     * @returns {FocusNode | null} The node that's actively being focused on 
     */
    get currentNode(){
        return this.#currentNode;
    }

    /**
     * Returns the last node that was focused on
     * @returns {FocusNode | null} The node that was last used
     */
    get previousNode(){
        return this.#previousNodeHistory.pop() ?? null;
    }


    /**
     * Method exclusively called for whenever the back button is pressed to set the node to be the 
     * previous node without actually causing a loop
     * @param {FocusNode} previousNode The last node actually meant to be set
     */
    setLastNode(previousNode){
        // Given the situation, this is always guarunteed to happen. However, TypeScript is scared that it wont be.
        if (this.#currentNode){
            this.#currentNode.focused = false;
        }
        this.#currentNode = previousNode;
        this.#currentNode.focused = true;
    }

    /**
     * Removes all references to the graph
     */
    clearHistory(){
        this.#previousNodeHistory.length = 0;
    }
}