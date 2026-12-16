import { sceneWidth, sceneHeight } from "../modules/consts.js";
import { SceneManager } from "../singletons/scene_manager.js";
import { MainMenuScene } from "../../stored_instances/scenes/menu_scene.js";
import { manifest } from "./assets.js";
import "../modules/ui_navigation.js";



/**
 * @type {PIXI.Application} A reference to the application that the game takes place in entirely
 */
const app = new PIXI.Application();

/**
 * @type {HTMLElement | null} The div containing all of the content of the game
 */
const contentArea = document.body.querySelector('div');


app.stage.eventMode = 'none';
app.stage.interactiveChildren = false;
setup();

async function setup(){
    await PIXI.Assets.init({manifest});
    await app.init({width: sceneWidth, height: sceneHeight, antialias: true});

    if (contentArea){
        contentArea.appendChild(app.canvas);
    }

    SceneManager.app = app;
    SceneManager.instance.changeScene(MainMenuScene);
}