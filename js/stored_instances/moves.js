import { AreaAttack, BasicAttack, MegalovaniaAttack, TimTackleAttack, CreeperAttack, SlapAttack,
    LayoffsAttack, ThickOfItAttack, RampocalypseDebuff, PerchanceBuff, SlapDefenseDebuff,
    WhiskeyDebuff, GaslightDebuff,
    RamSiphon,
    WhiskeyHeal, } from "../stored_instances/move_components.js"
import { Move } from "../classes_and_enums/game_components/move.js"

/**
 * A collection of all of the moves available
 */

// Test Moves
export const SimpleMove = new Move("Attack", "Strike your foe with a simple wack", 1, [BasicAttack]);
export const AOEMove = new Move("AOE Attack", "Strike the entire battlefield at once, with the sacrifice of hitting yourself", 2, [AreaAttack]);


// Dark wizard
export const SamsRampocalypse = new Move("Sam Altman's Rampocalypse", "Steal RAM to distract your opponent's anger", 1, [RampocalypseDebuff, RamSiphon]);
export const Perchance = new Move("Perchance", "Confuse your opponent with a one-word answer to boost your attack", 1, [PerchanceBuff]);
export const Megalovania = new Move("Megalovania", "Do you think the worst person can change?", 1, [MegalovaniaAttack]);
export const CreeperAhMan = new Move("Creeper, Aww Man", "So we back in the mines", 3, [CreeperAttack]);

// Shared by the fire and toxic wizards
export const TimSweenyTackle = new Move("Tim Sweeny Tackle", "Throw Tim Sweeny at your enemies", 1, [TimTackleAttack]);
export const WhiskeySplash = new Move("Fireball Whiskey Splash", "Alcoholism lowers your opponent's attack and heals the soul", 2, [WhiskeyDebuff, WhiskeyHeal]);

// Fire wizard
export const SlippingJimmySlap = new Move("Slipping Jimmy Slap", "I guess you better call Saul", 2, [SlapAttack, SlapDefenseDebuff]);
export const ThickOfIt = new Move("Thick of It", "Play a terrible song to burst your enemy's eardrums", 1, [ThickOfItAttack]);

// Toxic wizard
export const SteamIsAMonopoly = new Move("Steam Is a Monopoly", "Tim Sweeny complains for so long that it annoys everyone", 1, [GaslightDebuff]);
export const Layoffs = new Move("Layoffs", "No job, no money", 1, [LayoffsAttack]);

export const DarkWizardMoves = [SamsRampocalypse, Perchance, Megalovania, CreeperAhMan];
export const FireWizardMoves = [TimSweenyTackle, SlippingJimmySlap, WhiskeySplash, ThickOfIt];
export const ToxicWizardMoves = [TimSweenyTackle, WhiskeySplash, SteamIsAMonopoly, Layoffs];