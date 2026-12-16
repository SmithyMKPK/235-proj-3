import { Scene } from "../../classes_and_enums/ui_elements/scene.js";
import { FocusNode } from "../../classes_and_enums/ui_elements/focus_node.js";
import { HBoxContainer } from "../../classes_and_enums/ui_elements/hbox_container.js";
import { TitleLabelStyle, RegularLabelStyle, SubtitleLabelStyle, sceneWidth, sceneHeight} from "../../classes_and_enums/modules/consts.js";
import { VBoxContainer } from "../../classes_and_enums/ui_elements/vbox_container.js";
import { MainMenuScene } from "../scenes/menu_scene.js";
import { SceneManager } from "../../classes_and_enums/singletons/scene_manager.js";
import { SelectCharacterScene } from "../scenes/select_character.js";


export const SelectGamemodeScene = {
    bundles: [""],

    build(){
        /**
         * Instructions for the user to select a game mode
         */
        const SelectGamemodeTitleText = new PIXI.Text({
            text: "Select the Gamemode \nyou'd like to play!",
            style: TitleLabelStyle,
            anchor: 0.5,
            x: sceneWidth / 2,
            y: sceneWidth / 3,
        });

        const LocalMultiplayerTitleText = new PIXI.Text({
            text:"LOCAL MULTIPLAYER",
            style: SubtitleLabelStyle,
            anchor: 0.5
        });

        const LocalMultiplayerText = new PIXI.Text({
            text:"Duke it out against a friend!",
            style: RegularLabelStyle,
            anchor: 0.5
        });

        const SingleplayerText = new PIXI.Text({
            text:"Duke it out against a CPU!",
            style: RegularLabelStyle,
            anchor: 0.5
        });

        const SingleplayerTitleText = new PIXI.Text({
            text:"SINGLEPLAYER",
            style: SubtitleLabelStyle,
            anchor: 0.5
        });

        const ReturnToMenuButton = new PIXI.Text({
            text:"Return to Main Menu",
            style: SubtitleLabelStyle,
            anchor: 0.5,
            x: sceneWidth / 2,
            y: sceneWidth - sceneWidth / 8
        });


        const SelectGamemodeTitleNode = new FocusNode(SelectGamemodeTitleText);

        const LocalMultiplayerTitleNode = new FocusNode(LocalMultiplayerTitleText);

        const SingleplayerTitleNode = new FocusNode(SingleplayerTitleText);

        const LocalMultiplayerNode = new FocusNode(LocalMultiplayerText);

        const SingleplayerNode = new FocusNode(SingleplayerText);

        const MainMenuNode = new FocusNode(ReturnToMenuButton);


        const LocalMultiplayerContainer = new VBoxContainer(0, 0, 10, [LocalMultiplayerTitleNode, LocalMultiplayerNode]);

        const SingleplayerContainer = new VBoxContainer(0, 0, 10, [SingleplayerTitleNode, SingleplayerNode]);

        const GamemodeOptions = new HBoxContainer(sceneWidth / 2, sceneHeight - sceneHeight / 4, 50, [SingleplayerContainer, LocalMultiplayerContainer]);


        MainMenuNode.upNeighbor = SingleplayerContainer;
        LocalMultiplayerContainer.downNeighbor = MainMenuNode;
        SingleplayerContainer.downNeighbor = MainMenuNode;


        const GamemodeScene = new Scene([SelectGamemodeTitleNode, GamemodeOptions, MainMenuNode], SingleplayerContainer);


        GamemodeScene.setSelectAction(MainMenuNode, () => {
            SceneManager.instance.changeScene(MainMenuScene);
        });

        GamemodeScene.setSelectAction(LocalMultiplayerContainer, () => {
            SceneManager.instance.changeScene(SelectCharacterScene);
        })

        return GamemodeScene;
    }
}