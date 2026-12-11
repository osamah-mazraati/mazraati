/**
 * Types for the game. Everything the game knows about the world is described
 * here, so new crops, buildings and quests only need a new entry in content.ts.
 */

export type CropId =
    | 'wheat'
    | 'carrot'
    | 'tomato'
    | 'strawberry'
    | 'corn'
    | 'pumpkin';

export type BuildingId =
    | 'well'
    | 'house'
    | 'bakery'
    | 'barn'
    | 'market'
    | 'cafe';

export type QuestMetric =
    | 'plants'
    | 'harvests'
    | 'builds'
    | 'collects'
    | 'upgrades';

/** A crop you can plant in a farm plot. */
export interface Crop {
    id: CropId;
    name: string;
    emoji: string;
    /** Coins it costs to plant one seed. */
    cost: number;
    /** Coins you get when you harvest it. */
    sell: number;
    /** Experience for one harvest. */
    xp: number;
    /** Real seconds the crop needs to grow. */
    grow: number;
    /** Player level needed before the seed is sold to you. */
    level: number;
}

/** A building you can place in town. It pays coins on a timer. */
export interface BuildingDef {
    id: BuildingId;
    name: string;
    emoji: string;
    /** Coins to build it. */
    cost: number;
    /** Coins per payout at level 1. */
    income: number;
    /** Real seconds between payouts. */
    every: number;
    /** Experience for building it. */
    xp: number;
    /** Player level needed before it can be built. */
    level: number;
    blurb: string;
}

export interface QuestDef {
    id: string;
    title: string;
    metric: QuestMetric;
    target: number;
    /** Coins paid when you claim it. */
    reward: number;
}

/** One farm plot: either empty, or holding a crop planted at a timestamp. */
export interface Plot {
    crop: CropId | null;
    plantedAt: number | null;
}

/** One placed building. `lastCollect` is the timestamp of the last payout. */
export interface BuildingState {
    id: BuildingId;
    level: number;
    lastCollect: number;
}

export interface Stats {
    plants: number;
    harvests: number;
    builds: number;
    collects: number;
    upgrades: number;
}

/** The whole saved game. Bump `v` and add a migration when the shape changes. */
export interface GameState {
    v: number;
    coins: number;
    xp: number;
    level: number;
    /** null means the plot is still locked. */
    plots: (Plot | null)[];
    town: (BuildingState | null)[];
    stats: Stats;
    claimed: string[];
    startedAt: number;
    /** When this save was last written, used to pick the newest copy. */
    updatedAt: number;
}
