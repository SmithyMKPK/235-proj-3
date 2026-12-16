import { Character } from "../classes_and_enums/game_components/character.js";
import "../stored_instances/moves.js";
import { AOEMove, SimpleMove, DarkWizardMoves, FireWizardMoves, ToxicWizardMoves } from "../stored_instances/moves.js";

/**
 * This script stores all of the characters that exist in the game
 */
export const DarkWizard = new Character("Dark Wizard", 80, 30, DarkWizardMoves, "dark_wizard");

export const FireWizard = new Character("Fire Wizard", 100, 30, FireWizardMoves, "fire_wizard");

export const ToxicWizard = new Character("Toxic Wizard", 110, 30, ToxicWizardMoves, "toxic_wizard");