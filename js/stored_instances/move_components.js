import { Attack } from "../classes_and_enums/game_components/move_components/attack.js";
import { MoveComponent } from "../classes_and_enums/game_components/move_components/move_component.js";
import { BuffDebuff } from "../classes_and_enums/game_components/move_components/buff_defbuff.js";
import { RecoverStats } from "../classes_and_enums/game_components/move_components/recover_stats.js";


const Target = MoveComponent.TargetType;
const Stat = BuffDebuff.EffectingStat;


// Test Moves
export const BasicAttack = new Attack(MoveComponent.TargetType.OPPONENT, 0, 10, Attack.AttackType.FLAT);
export const AreaAttack = new Attack(MoveComponent.TargetType.ALL, 0, 10, Attack.AttackType.FLAT);

// Attacks
export const MegalovaniaAttack = new Attack(Target.OPPONENT, 0, 10, Attack.AttackType.FLAT);
export const TimTackleAttack = new Attack(Target.OPPONENT, 0, 20, Attack.AttackType.FLAT);
export const CreeperAttack = new Attack(Target.OPPONENT, 0, 40, Attack.AttackType.FLAT);
export const SlapAttack = new Attack(Target.OPPONENT, 15, 25, Attack.AttackType.FLAT);
export const LayoffsAttack = new Attack(Target.OPPONENT, 15, 35, Attack.AttackType.FLAT);
export const ThickOfItAttack = new Attack(Target.OPPONENT, 30, 50, Attack.AttackType.FLAT);

// Buffs and debuffs
export const RampocalypseDebuff = new BuffDebuff(Target.OPPONENT, 10, Stat.ATTACK, -0.35);
export const PerchanceBuff = new BuffDebuff(Target.SELF, 30, Stat.ATTACK, 1);
export const SlapDefenseDebuff = new BuffDebuff(Target.OPPONENT, 0, Stat.DEFENSE, -0.15);
export const WhiskeyDebuff = new BuffDebuff(Target.OPPONENT, 10, Stat.ATTACK, -0.4);
export const GaslightDebuff = new BuffDebuff(Target.ALL, 5, Stat.DEFENSE, -0.3);

// Recover Stats
export const RamSiphon = new RecoverStats(Target.SELF, 0, 15, RecoverStats.DegreeType.FLAT, RecoverStats.RecoveredStat.MANA);
export const WhiskeyHeal = new RecoverStats(Target.SELF, 10, 20, RecoverStats.DegreeType.FLAT, RecoverStats.RecoveredStat.HEALTH);