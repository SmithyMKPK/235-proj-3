import { FocusNode } from "../ui_elements/focus_node.js";

/**
 * A container of FocusNodes to be horizontally aligned and constrained to a particular area
 */
export class HBoxContainer extends FocusNode{
    /**
     * A reference to the container object in particular
     * @type {PIXI.Container}
     */
    #container;

    /**
     * The children that the node has, from left (index 0) to right (index #children.length - 1)
     * @type {Array<FocusNode>}
     */
    #children;

    /**
     * The gap between nodes
     * @type {Number}
     */
    #gap;

    /**
     * The total width the children occupy including the gaps
     * @type {number}
     */
    #boxWidth;


    get childNodes(){
        return this.#children;
    }


    /**
     * 
     * @param {Array<FocusNode>} initialChildren The nodes to initially be added with the hboxcontainer
     * @param {number} centerX The x-coordinates of the center of the container
     * @param {number} gap The gap that exists in nodes
     * @param {number} y The y-coordinate of the container 
     */
    constructor(centerX = 0, y = 0, gap = 10, initialChildren = []){
        super(new PIXI.Container());
        this.#container = this.object;
        this.#children = [];
        this.#gap = gap;
        this.#boxWidth = 0;
        this.#container.x = centerX;
        this.#container.y = y;

        for (const child of initialChildren){
            this.addChild(child);
        }
    }

    /**
     * Adds a child to the container to the right-most point
     * @param {FocusNode} child The node to be added to the container
     */
    addChild(child){
        this.#children.push(child);
        this.#container.addChild(child.object);
        this.#resizeSelf();
        this.#neighborChildren();
        this.dispatchEvent(new CustomEvent('childadded', {detail: child}));
    }

    /**
     * Removes a child from the 
     * @param {FocusNode} child The child to be removed
     * @returns {void} 
     */
    removeChild(child){
        const index = this.#children.indexOf(child);

        if (index === -1){
            return;
        }

        this.#children.splice(index, 1);
        this.#container.removeChild(child.object);
        this.#resizeSelf();
        this.#neighborChildren();
        this.dispatchEvent(new CustomEvent('childremoved', { detail: child }));
    }

    /**
     * Resizes each child node while also changing the entire position of the container
     */
    #resizeSelf(){
        let leftMostPoint = 0;

        for (const child of this.#children){
            let bounds = child.object.getLocalBounds();

            // Doing it this way ensures that the objects (which go by the top left-most position) can properly be formatted correctly
            child.object.x = leftMostPoint - bounds.minX; 

            leftMostPoint += bounds.width + this.#gap;
        }

        this.#boxWidth = Math.max(0, leftMostPoint - this.#gap);

        this.#container.pivot.x = this.#boxWidth / 2;
    }

    /**
     * Sets each child's neighbors to manually be set to one another
     */
    #neighborChildren(){
        for (let i = 0; i < this.#children.length; i++){
            let currentObject = this.#children[i];
            let leftNeighbor = null;
            let rightNeighbor = null;

            if (i - 1 >= 0){
                leftNeighbor = this.#children[i - 1];
            }

            if (i + 1 < this.#children.length){
                rightNeighbor = this.#children[i + 1];
            }

            currentObject.leftNeighbor = leftNeighbor;
            currentObject.rightNeighbor = rightNeighbor;
        }
    }
}