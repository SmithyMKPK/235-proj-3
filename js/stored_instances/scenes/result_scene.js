import { Scene } from "../../classes_and_enums/ui_elements/scene.js";
import { FocusNode } from "../../classes_and_enums/ui_elements/focus_node.js";
import { TitleLabelStyle, RegularLabelStyle, sceneWidth, sceneHeight } from "../../classes_and_enums/modules/consts.js";
import { SceneManager } from "../../classes_and_enums/singletons/scene_manager.js";
import { BattleState } from "../../classes_and_enums/singletons/battle_state.js";
import { MainMenuScene } from "../scenes/menu_scene.js";

export const ResultScene = {
    bundles: [],

    build(){
        const state = BattleState.instance;
        const winner = state.winner;     // null means both fell at the same time

        const WinnerText = new PIXI.Text({
            text: winner ? `Winner:\n${winner.name}` : "It's a draw!",
            style: TitleLabelStyle,
            anchor: 0.5,
            x: sceneWidth / 2,
            y: sceneHeight / 2,
        });

        const ReturnText = new PIXI.Text({
            text: "Return to Main Menu",
            style: RegularLabelStyle,
            anchor: 0.5,
            x: sceneWidth / 2,
            y: sceneHeight * 0.75,
        });

        const WinnerNode = new FocusNode(WinnerText);
        const ReturnNode = new FocusNode(ReturnText);

        const resultScene = new Scene([WinnerNode, ReturnNode], ReturnNode);

        resultScene.setSelectAction(ReturnNode, () => {
            state.resetState();
            SceneManager.instance.changeScene(MainMenuScene);
        });

        return resultScene;
    },
};