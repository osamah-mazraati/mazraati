import type { BuildingDef, Crop, QuestDef } from './types';

/**
 * All game content lives here. To add a crop, a building, a quest, more farm
 * plots or a new level, add an entry to the lists below: the engine and the
 * screens read from them and need no other change.
 */

export const SAVE_KEY = 'farm-town.v1';
export const SAVE_VERSION = 1;

/** Coins and level needed for each extra farm plot, in plot order. */
export const PLOT_UNLOCKS: { cost: number; level: number }[] = [
    { cost: 0, level: 1 },
    { cost: 0, level: 1 },
    { cost: 0, level: 1 },
    { cost: 0, level: 1 },
    { cost: 220, level: 2 },
    { cost: 450, level: 3 },
    { cost: 900, level: 4 },
    { cost: 1600, level: 5 },
    { cost: 2800, level: 6 },
];

/** Total experience needed to reach each level. Index is the level. */
export const LEVEL_XP = [0, 0, 30, 80, 160, 280, 450, 700, 1000, 1400, 1900];

export const MAX_BUILDING_LEVEL = 5;

/** How many payouts a building can hold before you must collect. */
export const MAX_STORED_PAYOUTS = 8;

export const CROPS: Crop[] = [
    { id: 'wheat', name: 'قمح', emoji: '🌾', cost: 6, sell: 14, xp: 4, grow: 20, level: 1 },
    { id: 'carrot', name: 'جزر', emoji: '🥕', cost: 15, sell: 38, xp: 9, grow: 60, level: 1 },
    { id: 'tomato', name: 'طماطم', emoji: '🍅', cost: 30, sell: 80, xp: 18, grow: 180, level: 2 },
    { id: 'strawberry', name: 'فراولة', emoji: '🍓', cost: 60, sell: 175, xp: 34, grow: 480, level: 3 },
    { id: 'corn', name: 'ذرة', emoji: '🌽', cost: 110, sell: 330, xp: 60, grow: 1200, level: 4 },
    { id: 'pumpkin', name: 'قرع', emoji: '🎃', cost: 210, sell: 660, xp: 110, grow: 2700, level: 6 },
];

export const BUILDINGS: BuildingDef[] = [
    { id: 'well', name: 'بئر', emoji: '💧', cost: 60, income: 9, every: 30, xp: 8, level: 1, blurb: 'يسقي الأرض ويمنحك عملات كل نصف دقيقة.' },
    { id: 'house', name: 'بيت', emoji: '🏠', cost: 150, income: 24, every: 60, xp: 20, level: 1, blurb: 'أول بيت في قريتك، ودخله كل دقيقة.' },
    { id: 'bakery', name: 'مخبز', emoji: '🥖', cost: 340, income: 58, every: 90, xp: 40, level: 2, blurb: 'يخبز من قمحك ويبيع الخبز.' },
    { id: 'barn', name: 'حظيرة', emoji: '🐄', cost: 650, income: 115, every: 120, xp: 70, level: 3, blurb: 'حليب وجبن، ودخل أكبر.' },
    { id: 'market', name: 'سوق', emoji: '🏪', cost: 1200, income: 230, every: 180, xp: 120, level: 4, blurb: 'أهل القرية يشترون منك كل يوم.' },
    { id: 'cafe', name: 'مقهى', emoji: '☕', cost: 2200, income: 440, every: 240, xp: 200, level: 5, blurb: 'أجمل مكان في القرية، وأعلى دخلًا.' },
];

export const QUESTS: QuestDef[] = [
    { id: 'q-plants', title: 'ازرع 8 بذور', metric: 'plants', target: 8, reward: 60 },
    { id: 'q-harvests', title: 'احصد 6 محاصيل', metric: 'harvests', target: 6, reward: 80 },
    { id: 'q-builds', title: 'ابنِ أول مبنى في القرية', metric: 'builds', target: 1, reward: 100 },
    { id: 'q-collects', title: 'اجمع أرباح المباني 5 مرات', metric: 'collects', target: 5, reward: 90 },
    { id: 'q-upgrades', title: 'طوّر مبنيين', metric: 'upgrades', target: 2, reward: 140 },
];

export const CROPS_BY_ID = CROPS.reduce<Record<string, Crop>>((all, crop) => {
    all[crop.id] = crop;
    return all;
}, {});

export const BUILDINGS_BY_ID = BUILDINGS.reduce<Record<string, BuildingDef>>((all, building) => {
    all[building.id] = building;
    return all;
}, {});

/** Farm plots and town tiles in the starting village. */
export const FARM_PLOTS = PLOT_UNLOCKS.length;
export const TOWN_TILES = 6;
