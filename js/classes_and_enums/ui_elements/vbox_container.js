import { FocusNode } from "../ui_elements/focus_node.js";

/**
 * A container of FocusNodes to be vertically aligned
 */
export class VBoxContainer extends FocusNode{
    /** 
     * @type {PIXI.Container}
     */
    #container;

    /**
     * The children, from top (index 0) to bottom (index #children.length - 1)
     * @type {Array<FocusNode>}
     */
    #children;

    /** @type {number} */
    #gap;

    /**
     * The total height the children occupy including the gaps
     * @type {number}
     */
    #boxHeight;

    get childNodes(){
        return this.#children;
    }

    /**
     * @param {number} x The x-coordinate of the column's center line
     * @param {number} centerY The y-coordinate of the center of the container
     * @param {number} gap The gap between nodes
     * @param {Array<FocusNode>} initialChildren The nodes to initially add
     */
    constructor(x = 0, centerY = 0, gap = 10, initialChildren = []){
        super(new PIXI.Container());
        this.#container = this.object;
        this.#children = [];
        this.#gap = gap;
        this.#boxHeight = 0;
        this.#container.x = x;
        this.#container.y = centerY;

        for (const child of initialChildren){
            this.addChild(child);
        }
    }

    /**
     * Adds a child from the container
     * @param {FocusNode} child The child to be added
     * @returns {void}
     */
    addChild(child){
        this.#children.push(child);
        this.#container.addChild(child.object);
        this.#resizeSelf();
        this.#neighborChildren();
        this.dispatchEvent(new CustomEvent('childadded', { detail: child }));
    }

    /**
     * Removes a child from the container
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
     * Resizes the container whenever needed
     */
    #resizeSelf(){
        let topMostPoint = 0;

        for (const child of this.#children){
            let bounds = child.object.getLocalBounds();

            // This way, each child is centered on the column's center line
            child.object.x = -(bounds.minX + bounds.width / 2);

            child.object.y = topMostPoint - bounds.minY;

            topMostPoint += bounds.height + this.#gap;
        }

        this.#boxHeight = Math.max(0, topMostPoint - this.#gap);

        this.#container.pivot.y = this.#boxHeight / 2;
    }

    /**
     * Neighbors each of the children to be connected to one another automatically
     */
    #neighborChildren(){
        for (let i = 0; i < this.#children.length; i++){
            let currentObject = this.#children[i];

            let upNeighbor = null;

            let downNeighbor = null;

            if (i - 1 >= 0){
                upNeighbor = this.#children[i - 1];
            }

            if (i + 1 < this.#children.length){
                downNeighbor = this.#children[i + 1];
            }

            currentObject.upNeighbor = upNeighbor;
            currentObject.downNeighbor = downNeighbor;
        }
    }
}