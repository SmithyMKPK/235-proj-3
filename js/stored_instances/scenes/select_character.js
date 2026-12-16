import { Scene } from "../../classes_and_enums/ui_elements/scene.js";
import { FocusNode } from "../../classes_and_enums/ui_elements/focus_node.js";
import { HBoxContainer, } from "../../classes_and_enums/ui_elements/hbox_container.js";
import { SceneManager } from "../../classes_and_enums/singletons/scene_manager.js";
import { TitleLabelStyle, RegularLabelStyle, SubtitleLabelStyle, sceneWidth, sceneHeight } from "../../classes_and_enums/modules/consts.js";
import { Character } from "../../classes_and_enums/game_components/character.js";
import { createPortrait } from "../../classes_and_enums/modules/character_sprites.js";
import {ToxicWizard, DarkWizard, FireWizard} from "../characters.js";
import { BattleState } from "../../classes_and_enums/singletons/battle_state.js";
import { SelectGamemodeScene } from "../scenes/select_gamemode.js";
import { MainMenuScene } from "../scenes/menu_scene.js";
import { MainBattleScene } from "../scenes/main_battle.js";


export const SelectCharacterScene = {
    bundles: ["menu", "character-dark_wizard", "character-fire_wizard", "character-toxic_wizard"],

    build(){
        const BattleStateInstance = BattleState.instance;
        const SelectingPlayer = BattleStateInstance.selectingPlayer;

        const PromptText = `PLAYER ${SelectingPlayer}: SELECT A CHARACTER`;

        const StatsStyle = RegularLabelStyle.clone();
        StatsStyle.fontSize = 15;
        StatsStyle.wordWrap = true;
        StatsStyle.wordWrapWidth = 260;
        StatsStyle.align = "center";

        const CharacterText = new PIXI.Text({
            text: "",
            style: StatsStyle,
            anchor: 0.5,
            x: sceneWidth - sceneWidth / 4,
            y: sceneHeight / 2.5,
        });

        const SelectCharacterPrompt = new FocusNode(new PIXI.Text({
            text: PromptText,
            style: TitleLabelStyle,
            anchor: 0.5,
            x: sceneWidth / 2,
            y: sceneHeight / 16,
        }))

        const ReturnToMenuNode = new FocusNode(new PIXI.Text({
            text:"Return to\n Main Menu",
            style: SubtitleLabelStyle,
            anchor: 0.5,
        }));

        const ReturnToModeNode = new FocusNode(new PIXI.Text({
            text:"Return to\n Gamemode Select",
            style: SubtitleLabelStyle,
            anchor: 0.5,
        }));

        const ConfirmNode = new FocusNode(new PIXI.Text({
            text: "Select",
            style: SubtitleLabelStyle,
            anchor: 0.5,
            x: sceneWidth / 2,
            y: sceneHeight - sceneHeight / 5,
        }));

        const ToxicWizardNode = new FocusNode(createPortrait("toxic_wizard", 2));
        const DarkWizardNode = new FocusNode(createPortrait("dark_wizard", 2));
        const FireWizardNode = new FocusNode(createPortrait("fire_wizard", 2));

        const CharacterStatsNode = new FocusNode(CharacterText);

        const WizardContainer = new HBoxContainer(sceneWidth / 4, sceneHeight / 2, 50, [ToxicWizardNode, FireWizardNode, DarkWizardNode]);

        const ReturnMenuContainer = new HBoxContainer(sceneWidth / 2, sceneWidth - sceneWidth / 8, 10, [ReturnToMenuNode, ReturnToModeNode]);


        ReturnToMenuNode.upNeighbor = ConfirmNode;
        ReturnToModeNode.upNeighbor = ConfirmNode;
        ConfirmNode.downNeighbor = ReturnToMenuNode;
        ConfirmNode.upNeighbor = ToxicWizardNode;

        const roster = [
            { node: ToxicWizardNode, character: ToxicWizard },
            { node: FireWizardNode, character: FireWizard },
            { node: DarkWizardNode, character: DarkWizard },
        ];

        /**
         * @type {Character | null}
         */
        let lastHighlightedCharacter = null;

        for (const entry of roster){
            entry.node.downNeighbor = ConfirmNode;

            entry.node.addEventListener("focused", () => {
                lastHighlightedCharacter = entry.character;
                CharacterText.text = createCharacterSheet(entry.character);
            })
        }


        const CharacterSelectScene = new Scene(
            [WizardContainer, CharacterStatsNode, ReturnMenuContainer, ConfirmNode, SelectCharacterPrompt],
            ToxicWizardNode);

    
        CharacterSelectScene.setSelectAction(ConfirmNode, () => {
            const picker = BattleStateInstance.selectingPlayer;

            if (!lastHighlightedCharacter || picker === null){
                return;
            }

            BattleStateInstance.createCharacterInstance(picker === 1, lastHighlightedCharacter);

            if (BattleStateInstance.selectingPlayer === -1){
                SceneManager.instance.changeScene(MainBattleScene);
            }
            else{
                SceneManager.instance.changeScene(SelectCharacterScene);
            }
        });

        CharacterSelectScene.setSelectAction(ReturnToMenuNode, () => {
            BattleStateInstance.resetState();
            SceneManager.instance.changeScene(MainMenuScene);
        });

        CharacterSelectScene.setSelectAction(ReturnToModeNode, () => {
            BattleStateInstance.resetState();
            SceneManager.instance.changeScene(SelectGamemodeScene);
        });

        return CharacterSelectScene;
    }
}

/**
 * Creates a character sheet based on a particular character
 * 
 * @param {Character} character The character to describe
 * @returns {String}
 */
function createCharacterSheet(character){
    const lines = [
        character.name,
        `HP: ${character.maxHealthPoints}  Mana: ${character.maxMana}`,
        "",
    ];

    for (const move of character.moves){
        lines.push(move.name);
        lines.push(move.description);
        lines.push(`Cooldown: ${move.turnCooldown} | Mana: ${move.manaCost} \n`);
    }

    return lines.join("\n");
}