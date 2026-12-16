import { Scene } from "../../classes_and_enums/ui_elements/scene.js";
import { FocusNode } from "../../classes_and_enums/ui_elements/focus_node.js";
import { VBoxContainer } from "../../classes_and_enums/ui_elements/vbox_container.js";
import { TitleLabelStyle, RegularLabelStyle, SubtitleLabelStyle, sceneWidth, sceneHeight } from "../../classes_and_enums/modules/consts.js";
import { SceneManager } from "../../classes_and_enums/singletons/scene_manager.js";
import { createBattleAnimation } from "../../classes_and_enums/modules/character_sprites.js";
import { BattleState } from "../../classes_and_enums/singletons/battle_state.js";
import { characterBundle } from "../../classes_and_enums/modules/assets.js";
import { Character } from "../../classes_and_enums/game_components/character.js";
import { NodeGraph } from "../../classes_and_enums/singletons/node_graph.js";
import { Move } from "../../classes_and_enums/game_components/move.js";
import { ResultScene } from "../scenes/result_scene.js";


/**
 * The amount of moves a character should have
 */
const CharacterMoveSlots = 4;


export const MainBattleScene = {
    bundles: () => {
        let state = BattleState.instance;
        let ids = [];

        if (state.playerOneCharacter){
            ids.push(state.playerOneCharacter.id);
        }
        if (state.playerTwoCharacter){
            ids.push(state.playerTwoCharacter.id);
        }

        return [...new Set(ids.map(characterBundle))];
    },
    build(){
        let state = BattleState.instance;
        let playerOne = requireCharacter(state.playerOneCharacter);
        let playerTwo = requireCharacter(state.playerTwoCharacter);
        let inputLocked = false;

        if (playerOne === null || playerTwo === null){
            throw new Error("The battle scene has one or both characters missing.");
        }

        state.startBattle();

        /**
         * @type {Array<ReturnType<typeof setTimeout>>}
         */
        let activeTimers = [];

        /**
         * Defines a intentional pause in the code until a particular time after a givebn time
         * @param {() => void} action The method to get called
         * @param {Number} ms 
         * @returns 
         */
        const later = (action, ms) => activeTimers.push(setTimeout(action, ms));

        // Display
        const TurnText = new PIXI.Text({
            text: "",
            style: TitleLabelStyle,
            anchor: 0.5,
            x: sceneWidth / 2,
            y: 40,
        });

        const LeftStats = new PIXI.Text({
            text: "",
            style: SubtitleLabelStyle,
            anchor: 0.5,
            x: sceneWidth * 0.15,
            y: sceneHeight * 0.6,
        });

        const RightStats = new PIXI.Text({
            text: "",
            style: SubtitleLabelStyle,
            anchor: 0.5,
            x: sceneWidth * 0.85,
            y: sceneHeight * 0.6,
        });

        const DetailsStyle = SubtitleLabelStyle.clone();
        DetailsStyle.wordWrap = true;
        DetailsStyle.wordWrapWidth = 280;
        DetailsStyle.align = "center";

        const DetailsText = new PIXI.Text({
            text: "",
            style: DetailsStyle,
            anchor: 0.5,
            x: sceneWidth / 2,
            y: sceneHeight * 0.68,
        });

        const leftSprite = createBattleAnimation(playerOne.id, 4);
        leftSprite.position.set(sceneWidth * 0.15, sceneHeight * 0.4);

        const rightSprite = createBattleAnimation(playerTwo.id, 4);
        rightSprite.scale.x *= -1;
        rightSprite.position.set(sceneWidth * 0.85, sceneHeight * 0.4);

        // Move menu
        let slotMoves = new Array(CharacterMoveSlots).fill(null);

        /**
         * @type {Array<PIXI.Text>}
         */
        let slotTexts = [];

        /**
         * @type {Array<FocusNode>}
         */
        let slotNodes = [];

        for (let i = 0; i < CharacterMoveSlots; i++){
            let text = new PIXI.Text({
                text: "-",
                style: RegularLabelStyle,
                anchor: 0.5,
            });
            let node = new FocusNode(text);

            node.addEventListener("focused", () => showDetails(slotMoves[i]));

            slotTexts.push(text);
            slotNodes.push(node);
        }

        let MoveMenu = new VBoxContainer(sceneWidth / 2, sceneHeight * 0.87, 8, slotNodes);
        console.log(slotNodes[0].downNeighbor === slotNodes[1]);

        // Scene
        const battleScene = new Scene([
            new FocusNode(TurnText),
            new FocusNode(leftSprite),
            new FocusNode(rightSprite),
            new FocusNode(LeftStats),
            new FocusNode(RightStats),
            new FocusNode(DetailsText),
            MoveMenu,
        ], slotNodes[0]);

        // Turn loop
        /**
         * Describes a character to be displayed for the player
         * 
         * @param {Character} character The character being described
         * @returns {String} A description of all of the characters
         */
        function printCharacter(character){
            return `${character.currentHealthPoints}/${character.maxHealthPoints}\n` +
                `Mana: ${character.currentMana}/${character.maxMana}`;
        }

        /**
         * Changes the stats to be more appropriate to what they should be
         */
        function refreshStats(){
            LeftStats.text = printCharacter(playerOne);
            RightStats.text = printCharacter(playerTwo);
        }

        /**
         * Shows the details of a move
         * @param {Move} move The move in question
         * @returns {void}
         */
        function showDetails(move){
            if (!move){
                DetailsText.text = "";
                return;
            }

            let cooldownNote = move.isOnCooldown() ? "\n(on cooldown)" : "";
            DetailsText.text = `${move.description}\nCooldown: ${move.turnCooldown} | Mana: ${move.manaCost}${cooldownNote}`;
        }

        /** 
         * Updates every label for whoever's turn it is 
         */
        function drawTurn(){
            let currentTurn = state.currentCharacterTurn;

            if (!currentTurn){
                return;
            }

            let usable = currentTurn.validMoves;
            let moves = currentTurn.moves;

            TurnText.text = `${currentTurn?.name}'s Turn`;

            for (let i = 0; i < CharacterMoveSlots; i++){
                const move = moves[i] ?? null;
                slotMoves[i] = move;
                slotTexts[i].text = move ? move.name : "-";
                slotTexts[i].alpha = move && usable.includes(move) ? 1 : 0.4;
            }

            refreshStats();
            showDetails(slotMoves[0]);
        }

        /**
         * Begins a turn UI-wise
         */
        function startTurn(){
            drawTurn();
            NodeGraph.instance.currentNode = slotNodes[0];
            NodeGraph.instance.clearHistory();
        }

        /**
         * Performs actions that have to occur only after a move is done
         */
        function afterMove(){
            inputLocked = true;
            refreshStats();

            if (state.isBattleOver()){
                return;
            }

            later(() => {
                inputLocked = false;
                startTurn();
            }, 900);
        }

        /**
         * Actually executes the move
         * @param {Number} index The index of the slot
         */
        function playMove(index){
            let move = slotMoves[index];
            let user = state.currentCharacterTurn;

            if (inputLocked || !move || !user){
                return;
            }

            if (!state.executeMove(user, move)){
                DetailsText.text = "Can't use that right now";
                return;
            }

            afterMove();
        }

        /**
         * Returns the character, or fails loudly if one was never chosen
         * @param {Character | null} character
         * @returns {Character}
         */
        function requireCharacter(character){
            if (!character){
                throw new Error("The battle scene has one or both characters missing.");
            }
            return character;
        }

        slotNodes.forEach((node, i) => {
            battleScene.setSelectAction(node, () => playMove(i));
        });

        // The end of the battle
        const controller = new AbortController();

        state.addEventListener(BattleState.Events.BATTLE_OVER, () => {
            later(() => SceneManager.instance.changeScene(ResultScene), 1500);
        });

        battleScene.addCleanup(() => {
            controller.abort();
            activeTimers.forEach(clearTimeout);
            leftSprite.destroy();
            rightSprite.destroy();
        });

        drawTurn();
        return battleScene;
    }

}