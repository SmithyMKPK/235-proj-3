import { Scene } from "../../classes_and_enums/ui_elements/scene.js";
import { FocusNode } from "../../classes_and_enums/ui_elements/focus_node.js";
import { HBoxContainer } from "../../classes_and_enums/ui_elements/hbox_container.js";
import { TitleLabelStyle, RegularLabelStyle, SubtitleLabelStyle, sceneWidth, sceneHeight } from "../../classes_and_enums/modules/consts.js";
import { SceneManager } from "../../classes_and_enums/singletons/scene_manager.js";
import { SelectGamemodeScene } from "../scenes/select_gamemode.js";
import { createBattleAnimation } from "../../classes_and_enums/modules/character_sprites.js";

export const MainMenuScene = {
    bundles: ["character-dark_wizard", "character-fire_wizard", "character-toxic_wizard"],

    build(){
        /**
         * The text for the main title
         * @type {PIXI.Text}
         */
        const TitleText = new PIXI.Text({
            text: "Untitled Battle Sim",
            style: TitleLabelStyle,
            anchor: 0.5,
            x: sceneWidth / 2,
            y: sceneHeight / 6,
        });

        /**
         * The text for the subtitle
         */
        const SubtitleText = new PIXI.Text({
            text: "An Over-Engineered & Last-Minute Project by \nAdon Smith Griffin",
            style: SubtitleLabelStyle,
            anchor: 0.5,
            x: sceneWidth / 2,
            y: sceneHeight / 4,
        });

        const DocumentationText = new PIXI.Text({
            text: "Documentation",
            style: RegularLabelStyle,
            anchor: 0.5,
        });

        const PlayText = new PIXI.Text({
            text: "Play",
            style: RegularLabelStyle,
            anchor: 0.5,
        });

        const PropasText = new PIXI.Text({
            text: "Proposal",
            style: RegularLabelStyle,
            anchor: 0.5,
        });


        /**
         * The node for the title
         */
        const TitleNode = new FocusNode(TitleText);

        /**
         * The node for the subtitle
         */
        const SubtitleNode = new FocusNode(SubtitleText)

        const DocumentationNode = new FocusNode(DocumentationText);

        const PlayNode = new FocusNode(PlayText);

        const ProposalNode = new FocusNode(PropasText);

        const ToxicWizardNode = new FocusNode(createBattleAnimation("toxic_wizard", 4));

        const DarkWizardNode = new FocusNode(createBattleAnimation("dark_wizard", 4));

        const FireWizardNode = new FocusNode(createBattleAnimation("fire_wizard", 4));

        const SelectContainer = new HBoxContainer(sceneWidth / 2, sceneHeight - sceneHeight / 4, 50, [DocumentationNode, PlayNode, ProposalNode]);

        const SpritesContainer = new HBoxContainer(sceneWidth / 2, sceneHeight / 2, 100, [ToxicWizardNode, DarkWizardNode, FireWizardNode]);


        const MenuScene = new Scene([TitleNode, SubtitleNode, SelectContainer, SpritesContainer], PlayNode);


        MenuScene.setSelectAction(PlayNode, () => {
            SceneManager.instance.changeScene(SelectGamemodeScene);
        });

        MenuScene.setSelectAction(DocumentationNode, () => {
            window.open("documentation.html", "_blank");
        });

        MenuScene.setSelectAction(ProposalNode, () =>{
            window.open("proposal.html", "_blank");
        });

        
        MenuScene.addCleanup(() => {
            ToxicWizardNode.object.destroy();
            FireWizardNode.object.destroy();
            DarkWizardNode.object.destroy();
        });

        return MenuScene;
    }
}