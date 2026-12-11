import {
    BUILDINGS,
    BUILDINGS_BY_ID,
    CROPS,
    CROPS_BY_ID,
    LEVEL_XP,
    MAX_BUILDING_LEVEL,
    MAX_STORED_PAYOUTS,
    PLOT_UNLOCKS,
} from './content';
import type { BuildingDef, BuildingState, Crop, GameState, Plot, QuestDef } from './types';

/**
 * Pure game rules. Nothing here touches React or storage, so the rules can be
 * reused by a future native client, a test or a server.
 */

export type PlotPhase = 'empty' | 'growing' | 'ready';

export interface PlotStatus {
    phase: PlotPhase;
    /** Milliseconds left until it is ready, 0 when ready or empty. */
    remain: number;
    /** 0 to 1 growth. */
    progress: number;
}

export interface BuildingStatus {
    /** Payouts waiting to be collected. */
    cycles: number;
    /** Coins you get if you collect now. */
    gain: number;
    /** Milliseconds until the next payout. */
    remain: number;
    /** 0 to 1 towards the next payout. */
    progress: number;
    full: boolean;
}

/** mm:ss, or h:mm:ss for long crops. */
export function formatDuration(ms: number): string {
    const total = Math.max(0, Math.ceil(ms / 1000));
    const hours = Math.floor(total / 3600);
    const minutes = Math.floor((total % 3600) / 60);
    const seconds = total % 60;
    const pad = (value: number) => String(value).padStart(2, '0');
    return hours > 0 ? `${hours}:${pad(minutes)}:${pad(seconds)}` : `${minutes}:${pad(seconds)}`;
}

/** Seconds written the way a person says it: 20 ثانية, 3 دقائق. */
export function formatWait(seconds: number): string {
    if (seconds < 60) return `${seconds} ثانية`;
    const minutes = Math.round(seconds / 60);
    if (minutes < 60) return minutes === 1 ? 'دقيقة' : minutes === 2 ? 'دقيقتين' : `${minutes} دقائق`;
    const hours = Math.round(minutes / 60);
    return hours === 1 ? 'ساعة' : hours === 2 ? 'ساعتين' : `${hours} ساعات`;
}

/** Coins written the way Arabic counts them: عملة واحدة، عملتان، 3 عملات، 120 عملة. */
export function coinsText(amount: number): string {
    if (amount === 1) return 'عملة واحدة';
    if (amount === 2) return 'عملتان';
    if (amount >= 3 && amount <= 10) return `${amount} عملات`;
    return `${amount} عملة`;
}

/** Plots written the way Arabic counts them. */
export function plotsText(count: number): string {
    if (count === 1) return 'أرض واحدة';
    if (count === 2) return 'أرضان';
    if (count >= 3 && count <= 10) return `${count} أراضٍ`;
    return `${count} أرضًا`;
}

/** Harvests written the way Arabic counts them. */
export function harvestsText(count: number): string {
    if (count === 1) return 'محصول واحد';
    if (count === 2) return 'محصولين';
    if (count >= 3 && count <= 10) return `${count} محاصيل`;
    return `${count} محصولًا`;
}

export function levelForXp(xp: number): number {
    let level = 1;
    while (level < LEVEL_XP.length - 1 && xp >= LEVEL_XP[level + 1]) level += 1;
    return level;
}

/** Experience between the current level and the next one, for the HUD bar. */
export function levelProgress(xp: number): { level: number; into: number; span: number; ratio: number; next: number | null } {
    const level = levelForXp(xp);
    const floor = LEVEL_XP[level] ?? 0;
    const ceiling = LEVEL_XP[level + 1];
    if (ceiling === undefined) return { level, into: xp - floor, span: 0, ratio: 1, next: null };
    const span = ceiling - floor;
    return { level, into: xp - floor, span, ratio: Math.min(1, Math.max(0, (xp - floor) / span)), next: ceiling };
}

export function cropDef(plot: Plot): Crop | null {
    return plot.crop ? CROPS_BY_ID[plot.crop] ?? null : null;
}

export function plotStatus(plot: Plot | null, now: number): PlotStatus {
    if (!plot || !plot.crop || plot.plantedAt === null) return { phase: 'empty', remain: 0, progress: 0 };
    const crop = CROPS_BY_ID[plot.crop];
    if (!crop) return { phase: 'empty', remain: 0, progress: 0 };
    const growMs = crop.grow * 1000;
    const elapsed = Math.max(0, now - plot.plantedAt);
    if (elapsed >= growMs) return { phase: 'ready', remain: 0, progress: 1 };
    return { phase: 'growing', remain: growMs - elapsed, progress: elapsed / growMs };
}

export function buildingDef(building: BuildingState): BuildingDef {
    return BUILDINGS_BY_ID[building.id];
}

/** Coins one payout gives at this building level. */
export function incomeFor(def: BuildingDef, level: number): number {
    return Math.round(def.income * Math.pow(1.55, Math.max(0, level - 1)));
}

/** Cost to take a building from `level` to the next one. */
export function upgradeCostFor(def: BuildingDef, level: number): number {
    return Math.round(def.cost * 0.9 * Math.pow(1.6, Math.max(0, level - 1)));
}

export function buildingStatus(building: BuildingState | null, now: number): BuildingStatus {
    if (!building) return { cycles: 0, gain: 0, remain: 0, progress: 0, full: false };
    const def = BUILDINGS_BY_ID[building.id];
    const periodMs = def.every * 1000;
    const elapsed = Math.max(0, now - building.lastCollect);
    const raw = Math.floor(elapsed / periodMs);
    const cycles = Math.min(MAX_STORED_PAYOUTS, raw);
    const intoPeriod = elapsed % periodMs;
    return {
        cycles,
        gain: cycles * incomeFor(def, building.level),
        remain: periodMs - intoPeriod,
        progress: intoPeriod / periodMs,
        full: raw >= MAX_STORED_PAYOUTS,
    };
}

export function plotUnlock(index: number): { cost: number; level: number } {
    return PLOT_UNLOCKS[index] ?? { cost: 0, level: 1 };
}

/** The next farm plot the player can open, if any. */
export function nextPlotUnlock(state: GameState): { index: number; cost: number; level: number } | null {
    const index = state.plots.findIndex((plot) => plot === null);
    if (index < 0) return null;
    return { index, ...plotUnlock(index) };
}

export function questProgress(quest: QuestDef, state: GameState): { progress: number; done: boolean; claimed: boolean } {
    const progress = Math.min(quest.target, state.stats[quest.metric] ?? 0);
    return {
        progress,
        done: progress >= quest.target,
        claimed: state.claimed.indexOf(quest.id) >= 0,
    };
}

export function canUpgradeBuilding(building: BuildingState): boolean {
    return building.level < MAX_BUILDING_LEVEL;
}

/** What the next level opens: seeds, buildings, a new plot. */
export function upcomingUnlocks(level: number): string[] {
    const nextLevel = level + 1;
    const labels = [
        ...CROPS.filter((crop) => crop.level === nextLevel).map((crop) => `بذور ${crop.name} ${crop.emoji}`),
        ...BUILDINGS.filter((building) => building.level === nextLevel).map((building) => `${building.name} ${building.emoji}`),
        ...(PLOT_UNLOCKS.some((unlock, index) => index > 0 && unlock.level === nextLevel) ? ['أرض جديدة في المزرعة'] : []),
    ];
    return labels;
}
