import { FARM_PLOTS, PLOT_UNLOCKS, SAVE_VERSION, TOWN_TILES } from './content';
import type { GameState } from './types';

/** A brand new village: a few coins, four open plots, an empty town. */
export function createSave(now = Date.now()): GameState {
    return {
        v: SAVE_VERSION,
        coins: 120,
        xp: 0,
        level: 1,
        plots: Array.from({ length: FARM_PLOTS }, (_, index) =>
            PLOT_UNLOCKS[index].cost === 0 && PLOT_UNLOCKS[index].level <= 1
                ? { crop: null, plantedAt: null }
                : null,
        ),
        town: Array.from({ length: TOWN_TILES }, () => null),
        stats: { plants: 0, harvests: 0, builds: 0, collects: 0, upgrades: 0 },
        claimed: [],
        startedAt: now,
        updatedAt: 0,
    };
}

/**
 * Read a stored game, repairing anything a newer or older version left behind.
 * Unknown fields are dropped and missing ones are filled from a fresh save, so
 * a shape change never leaves a broken game on someone's phone.
 */
export function normalizeSave(raw: unknown): GameState | null {
    if (!raw || typeof raw !== 'object') return null;
    const stored = raw as Partial<GameState>;
    if (stored.v !== SAVE_VERSION) return null;
    const base = createSave(typeof stored.startedAt === 'number' ? stored.startedAt : Date.now());

    const plots = Array.isArray(stored.plots) ? stored.plots : base.plots;
    const town = Array.isArray(stored.town) ? stored.town : base.town;

    return {
        ...base,
        coins: typeof stored.coins === 'number' ? stored.coins : base.coins,
        xp: typeof stored.xp === 'number' ? stored.xp : base.xp,
        level: typeof stored.level === 'number' ? stored.level : base.level,
        plots: base.plots.map((emptyPlot, index) => {
            const plot = plots[index];
            if (!plot) return null;
            return {
                crop: plot.crop ?? null,
                plantedAt: typeof plot.plantedAt === 'number' ? plot.plantedAt : null,
            };
        }),
        town: base.town.map((_, index) => {
            const building = town[index];
            if (!building || !building.id) return null;
            return {
                id: building.id,
                level: typeof building.level === 'number' ? Math.max(1, building.level) : 1,
                lastCollect: typeof building.lastCollect === 'number' ? building.lastCollect : Date.now(),
            };
        }),
        stats: { ...base.stats, ...(stored.stats ?? {}) },
        claimed: Array.isArray(stored.claimed) ? stored.claimed.filter((id) => typeof id === 'string') : [],
        updatedAt: typeof stored.updatedAt === 'number' ? stored.updatedAt : 0,
    };
}

/** The newer of two saves, so a stale copy never overwrites fresh progress. */
export function newestSave(a: GameState | null, b: GameState | null): GameState | null {
    if (!a) return b;
    if (!b) return a;
    return a.updatedAt >= b.updatedAt ? a : b;
}
