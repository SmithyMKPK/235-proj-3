import { FocusNode } from "../ui_elements/focus_node.js";

/**
 * For a scene, the asset bundles need to be defined and also how to build them for once they're loaded
 * @typedef {Object} SceneDefinition
 * @property {Array<String> | (() => Array<String>)} bundles The asset bundles that are loaded before the build method runs
 * @property {() => Scene} build Creates a new scene w/ all of the assets loaded in
 */

/**
 * A collection all of the node references that are in one general screen
 */
export class Scene{
    /**
     * The actions that the scene's 
     */
    #selectActions;

    /**
     * A reference to all of the nodes in a single scene
     * @type {Array<FocusNode>}
     */
    #focusNodes

    /**
     * The node to be focused on initially when the scene is loaded
     * @type {FocusNode | null}
     */
    #initialFocus;

    /**
     * The top-most node in the scene.
     * @type {PIXI.Container}
     */
    #root;
    
    /**
     * The current set of things needed to be done before a scene can be unloaded
     * @type {Array<() => void>}
     */
    #activeCleanups;


    /**
     * Returns the node that should initially be focused for when the scene is loaded
     * @type {FocusNode | null}
     */
    get initialFocus(){
        return this.#initialFocus;
    }


    /**
     * Creates a scene, starting with the nodes that first come with the scene
     * @param {Array<FocusNode>} initialFocusNodes The nodes that initially come with the scene
     * @param {null | FocusNode} initiallyFocusedNode The node that is focused at the start
     */
    constructor(initialFocusNodes = [], initiallyFocusedNode = null){
        this.#root = new PIXI.Container();
        this.#focusNodes = [];
        this.#initialFocus = initiallyFocusedNode;
        this.#selectActions = new Map();
        this.#activeCleanups = [];

        for (let node of initialFocusNodes){
            this.addChild(node);
        }
    }

    /**
     * Adds a child to the scene
     * @param {FocusNode} child The node being added
     */
    addChild(child){
        this.#root.addChild(child.object);
        this.#register(child);
    }

    /**
     * Removes references to all of the children from the scene
     */
    clear(){
        this.#focusNodes.forEach((node) => {
            this.#unregister(node);
        });
        this.#root.removeChildren();
    }

    /**
     * Loads the entire scene by adding the root to the application stage
     * @param {PIXI.Application} app A reference to the application
     */
    load(app){
        if (this.#root){
            app.stage.addChild(this.#root);
        }
    }

    /**
     * Removes each of the children from a scene
     * @param {PIXI.Application} app A reference to the entire application
     */
    unload(app){
        if (this.#root){
            app.stage.removeChild(this.#root);
        }

        for (const cleanup of this.#activeCleanups){
            cleanup();
        }

        this.#activeCleanups.length = 0;
    }

    /**
     * Removes a child by the value in the scene
     * @param {FocusNode} possibleChild The child in question to get removed
     * @returns {void}
     */
    removeChildByValue(possibleChild){
        if (!this.#focusNodes.includes(possibleChild)){
            return;
        }

        this.#root.removeChild(possibleChild.object);
        this.#unregister(possibleChild);
    }

    /**
     * Sets what happens when a given node is selected
     * @param {FocusNode} node The node to listen for
     * @param {() => void} action What to do when it is selected
     */
    setSelectAction(node, action){
        this.#selectActions.set(node, action);
    }

    /**
     * Registers something to run when the scene unloads
     * @param {() => void} cleanup
     */
    addCleanup(cleanup){
        this.#activeCleanups.push(cleanup);
    }

    /**
     * Registers a node into the scene and connects its events to the associated event listeners
     * @param {FocusNode} node The node in question being added
     */
    #register(node){
        this.#focusNodes.push(node);
        node.addEventListener('selected', this.#onNodeSelected);
        node.addEventListener('childadded', this.#onChildAdded);
        node.addEventListener('childremoved', this.#onChildRemoved);

        // Recursively adds event listeners to any other nodes associated with it
        for (const child of node.childNodes){
            this.#register(child);
        }
    }

    /**
     * Removes a node's references to the scene and its respective events 
     * @param {FocusNode} node The node in question being removed
     */
    #unregister(node){
        const index = this.#focusNodes.indexOf(node);

        if (index !== -1){
            this.#focusNodes.splice(index, 1);
        }

        node.removeEventListener('selected', this.#onNodeSelected);
        node.removeEventListener('childadded', this.#onChildAdded);
        node.removeEventListener('childremoved', this.#onChildRemoved);
        this.#selectActions.delete(node);

        for (const inner of node.childNodes){
            this.#unregister(inner);
        }
    }

    /**
     * Runs the action that was registered for the node that was selected
     * @param {Event} event The node that was selected
     */
    #onNodeSelected = (event) => {
        let node = /** @type {FocusNode} */ (event.target);
        let action = this.#selectActions.get(node);

        if (action){
            action();
        }
    };

    /**
     * Emitted for whenever a child is added to register it
     * @param {Event} event 
     */
    #onChildAdded = (event) => {
        this.#register(/** @type {CustomEvent} */ (event).detail);
    };

    /**
     * Emitted for whenever a child is removed to unregister it
     * @param {Event} event 
     */
    #onChildRemoved = (event) => {
        this.#unregister(/** @type {CustomEvent} */ (event).detail);
    };
}