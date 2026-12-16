import { NodeGraph } from "../singletons/node_graph.js";
import { FocusNode } from "../ui_elements/focus_node.js";
/**
 * This script is made to handle everything involving the focus buttons
 */

//#region HTML Elements
/**
 * @type {HTMLElement | null} The button to move the focus to the left
 */
const LeftButton = document.getElementById("left");

/**
 * @type {HTMLElement | null} The button to move the current focus to the right
 */
const RightButton = document.getElementById("right");;


/**
 * @type {HTMLElement | null} The button to move the current focus up
 */
const UpButton = document.getElementById("up");

/**
 * @type {HTMLElement | null} The button to move the current focus down
 */
const DownButton = document.getElementById("down");

/**
 * @type {HTMLElement | null} The button to select the node that the focus is on
 */
const ConfirmButton = document.getElementById("confirm");

/**
 * @type {HTMLElement | null} The button that moves the state of the UI to a previous state
 */
const BackButton = document.getElementById("back");
//#endregion

/**
 * The NodeGraph that the game uses
 * @type {NodeGraph}
 */
const NodeGraphInstance = NodeGraph.instance;

const moveLeft = () => moveFocus(node => node.leftNeighbor);
const moveRight = () => moveFocus(node => node.rightNeighbor);
const moveUp = () => moveFocus(node => node.upNeighbor);
const moveDown = () => moveFocus(node => node.downNeighbor);


//#region Keyboard Support
/**
 * The action that each physical key triggers
 * @type {Record<string, () => void>}
 */
const KeyActions = Object.freeze({
    ArrowLeft: moveLeft,
    ArrowRight: moveRight,
    ArrowUp: moveUp,
    ArrowDown: moveDown,
    KeyA: moveLeft,
    KeyD: moveRight,
    KeyW: moveUp,
    KeyS: moveDown,
    Enter: confirmSelection,
    Backspace: goBack,
});

/**
 * Reacts to any key input on the window and calls the appropriate method
 */
window.addEventListener("keydown", (event) => {
    if (event.repeat){
        return;
    }

    const action = KeyActions[event.code];

    if (action){
        event.preventDefault();
        action();
    }
});
//#endregion

//#region Special Button Actions
/**
 * Selects the node that the focus is on
 */
function confirmSelection(){
    NodeGraphInstance.currentNode?.select();
}

/**
 * Moves the UI back to the previous node
 */
function goBack(){
    const previousNode = NodeGraphInstance.previousNode;

    if (previousNode){
        NodeGraphInstance.setLastNode(previousNode);
    }
}
//#endregion

/**
 * Moves focus to a neighbor of the current node, if there is one
 * @param {(node: FocusNode) => FocusNode | null} pickNeighbor The neighbor to go to
 */
function moveFocus(pickNeighbor){
    let currentNode = NodeGraphInstance.currentNode;

    let neighbor;

    if (currentNode){
        neighbor = pickNeighbor(currentNode);
    }

    if (neighbor){
        NodeGraphInstance.currentNode = neighbor;
    }
}

//#region Event Listeners
LeftButton?.addEventListener("click", moveLeft);
RightButton?.addEventListener("click", moveRight);
UpButton?.addEventListener("click", moveUp);
DownButton?.addEventListener("click", moveDown);
ConfirmButton?.addEventListener("click", confirmSelection);
BackButton?.addEventListener("click", goBack);
//#endregion