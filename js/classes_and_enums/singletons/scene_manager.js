import { Singleton } from "../singletons/singleton.js";
import { NodeGraph } from "../singletons/node_graph.js";
import { Scene } from "../ui_elements/scene.js"

/**
 * Handles the loading of active scenes, lazily loading unloaded scenes, and scene control
 */
export class SceneManager extends Singleton{
    /**
     * The scene that's currently active and on-screen
     * @type {Scene | null}
     */
    #activeScene;

    /**
     * The asset bundles that are active
     * @type {Array<String>}
     */
    #activeBundles = [];

    /**
     * A reference to the entire application the game is running on
     * @type {PIXI.Application | null}
     */
    #app;


    /** 
     * Gets the instance of the scene manager
     * @returns {SceneManager} */
    static get instance() {
        return /** @type {SceneManager} */ (super.instance); // NOTE: The type casting is being done so that CheckJS doesn't get angy.
    }

    /**
     * Sets the value of the scene manager's application reference
     * @param {PIXI.Application} value The app that's being added
     */
    static set app(value){
        SceneManager.instance.#app = value;
    }


    /**
     * Initializes the references of all of the prior nodes 
     */
    constructor(){
        super();
        this.#activeScene = null;
        this.#app = null;
    }

    /**
     * Shifts into an entirely new scene, beginning the process
     * @param {import("../ui_elements/scene.js").SceneDefinition} toWhat The scene to switch to
     */
    async changeScene(toWhat){
        const NodeGraphInstance = NodeGraph.instance;

        // Firstly, check whether or not the application actually exists
        if (!this.#app){
            console.warn("Somehow, the app instance doesn't exist yet. Maybe fix that devs?");
            return;
        }

        let resolved = typeof toWhat.bundles === "function" ? toWhat.bundles() : toWhat.bundles;
        let bundles = [...new Set(resolved)];

        // Next, load all of the assets that the new scene needs
        await Promise.all(bundles.map(name => PIXI.Assets.loadBundle(name)));

        // Creates a scene that the textures exist in
        let newScene = toWhat.build();

        // Swaps the bundles
        let oldBundles = this.#activeBundles;

        // Takes all of the nodes actively in the scene and removes them from the application
        if (this.#activeScene){
            this.#unloadScene();
        }

        // Adds the new scene's assets to the app and clears the history so all referecnes to past nodes are removed
        // while also replacing the bundles 
        this.#activeScene = newScene;
        this.#activeBundles = bundles;
        this.#loadScene();
        
        // Sets the initial node to focus on the selected node
        if (this.#activeScene.initialFocus){
            NodeGraphInstance.currentNode = this.#activeScene.initialFocus;
        }
        else{
            console.warn("DEVELOPER FAULT: The current scene doesn't have a node to start out as focused. Please inform them.");
        }

        NodeGraphInstance.clearHistory();

        // Finally, frees all of the assets that the old scene are used considering that it's off stage
        let staleSceneAssets = oldBundles.filter(name => !bundles.includes(name));
        await Promise.all(staleSceneAssets.map(name => PIXI.Assets.unloadBundle(name)));
    }

    /**
     * Unloads a scene by removing the root from the stage as long as it exists
     */
    #unloadScene(){
        if (this.#activeScene && this.#app){
            this.#activeScene.unload(this.#app);          
        }
    }

    /**
     * Loads a scene by adding the root to the stage, say that there's a scene active
     */
    #loadScene(){
        if (this.#activeScene && this.#app){
            this.#activeScene.load(this.#app);
        }
    }
}