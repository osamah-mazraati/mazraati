import { useEffect, useRef, useState } from 'react';
import {
    BUILDINGS_BY_ID,
    CROPS_BY_ID,
    MAX_BUILDING_LEVEL,
    MAX_STORED_PAYOUTS,
    SAVE_KEY,
} from './content';
import {
    buildingStatus,
    coinsText,
    harvestsText,
    levelForXp,
    plotsText,
    plotStatus,
    plotUnlock,
    upgradeCostFor,
} from './engine';
import { createSave, newestSave, normalizeSave } from './save';
import type { BuildingId, CropId, GameState } from './types';

export interface Toast {
    id: number;
    text: string;
}

const STORAGE_KEY = `${SAVE_KEY}.app`;

function readSave(): GameState | null {
    try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        return raw ? normalizeSave(JSON.parse(raw)) : null;
    } catch {
        return null;
    }
}

function writeSave(state: GameState): boolean {
    try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        return true;
    } catch {
        return false;
    }
}

/**
 * Game state, saved in this browser, plus the actions the screens call.
 * The screens never touch storage or the rules directly.
 */
export function useGame() {
    const [state, setState] = useState<GameState>(() => newestSave(readSave(), null) ?? createSave());
    const [now, setNow] = useState(() => Date.now());
    const [toasts, setToasts] = useState<Toast[]>([]);
    const [banner, setBanner] = useState<string | null>(null);
    const [storageProblem, setStorageProblem] = useState(false);
    const stateRef = useRef(state);
    stateRef.current = state;
    const toastId = useRef(0);
    const bannerTimer = useRef<number | null>(null);

    // One clock for the whole game; every timer is derived from it.
    useEffect(() => {
        const timer = window.setInterval(() => setNow(Date.now()), 500);
        return () => window.clearInterval(timer);
    }, []);

    // Check once that this browser will keep a save.
    useEffect(() => {
        const probe = `${STORAGE_KEY}.probe`;
        try {
            window.localStorage.setItem(probe, '1');
            window.localStorage.removeItem(probe);
            setStorageProblem(false);
        } catch {
            setStorageProblem(true);
        }
    }, []);

    function toast(text: string) {
        const id = toastId.current + 1;
        toastId.current = id;
        setToasts((list) => [...list.slice(-2), { id, text }]);
        window.setTimeout(() => {
            setToasts((list) => list.filter((item) => item.id !== id));
        }, 1800);
    }

    /** Apply a change to a copy of the state, then save it. */
    function commit(mutate: (draft: GameState) => string | null) {
        const draft: GameState = {
            ...stateRef.current,
            plots: stateRef.current.plots.map((plot) => (plot ? { ...plot } : null)),
            town: stateRef.current.town.map((building) => (building ? { ...building } : null)),
            stats: { ...stateRef.current.stats },
            claimed: stateRef.current.claimed.slice(),
        };
        const message = mutate(draft);

        const reached = levelForXp(draft.xp);
        if (reached > draft.level) {
            const bonus = reached * 50;
            draft.level = reached;
            draft.coins += bonus;
            setBanner(`وصلت إلى المستوى ${reached} · مكافأة ${coinsText(bonus)}`);
            if (bannerTimer.current) window.clearTimeout(bannerTimer.current);
            bannerTimer.current = window.setTimeout(() => setBanner(null), 6000);
        }

        draft.updatedAt = Date.now();
        stateRef.current = draft;
        setState(draft);
        if (!writeSave(draft)) setStorageProblem(true);
        if (message) toast(message);
        return message;
    }

    function plant(index: number, cropId: CropId) {
        return commit((draft) => {
            const plot = draft.plots[index];
            const crop = CROPS_BY_ID[cropId];
            if (!plot || !crop) return null;
            if (plot.crop) return 'هذه الأرض مشغولة';
            if (draft.level < crop.level) return `بذور ${crop.name} تُفتح عند المستوى ${crop.level}`;
            if (draft.coins < crop.cost) return 'لا تملك عملات كافية';
            draft.coins -= crop.cost;
            plot.crop = crop.id;
            plot.plantedAt = Date.now();
            draft.stats.plants += 1;
            return `زرعت ${crop.name} ${crop.emoji}`;
        });
    }

    function plantAll(cropId: CropId) {
        return commit((draft) => {
            const crop = CROPS_BY_ID[cropId];
            if (!crop) return null;
            if (draft.level < crop.level) return `بذور ${crop.name} تُفتح عند المستوى ${crop.level}`;
            let planted = 0;
            draft.plots.forEach((plot) => {
                if (!plot || plot.crop || draft.coins < crop.cost) return;
                draft.coins -= crop.cost;
                plot.crop = crop.id;
                plot.plantedAt = Date.now();
                draft.stats.plants += 1;
                planted += 1;
            });
            if (!planted) return draft.coins < crop.cost ? 'لا تملك عملات كافية' : 'لا توجد أرض فارغة';
            return `زرعت ${crop.name} في ${plotsText(planted)}`;
        });
    }

    function harvest(index: number) {
        return commit((draft) => {
            const plot = draft.plots[index];
            const crop = plot && plot.crop ? CROPS_BY_ID[plot.crop] : null;
            if (!plot || !crop) return null;
            if (plotStatus(plot, Date.now()).phase !== 'ready') return 'المحصول لم يكتمل بعد';
            draft.coins += crop.sell;
            draft.xp += crop.xp;
            plot.crop = null;
            plot.plantedAt = null;
            draft.stats.harvests += 1;
            return `+${coinsText(crop.sell)} ${crop.emoji}`;
        });
    }

    function harvestAll() {
        return commit((draft) => {
            let coins = 0;
            let count = 0;
            draft.plots.forEach((plot) => {
                const crop = plot && plot.crop ? CROPS_BY_ID[plot.crop] : null;
                if (!plot || !crop) return;
                if (plotStatus(plot, Date.now()).phase !== 'ready') return;
                coins += crop.sell;
                draft.xp += crop.xp;
                plot.crop = null;
                plot.plantedAt = null;
                draft.stats.harvests += 1;
                count += 1;
            });
            if (!count) return 'لا يوجد محصول جاهز';
            draft.coins += coins;
            return `حصاد ${harvestsText(count)} · +${coinsText(coins)}`;
        });
    }

    function unlockPlot(index: number) {
        return commit((draft) => {
            const unlock = plotUnlock(index);
            if (draft.plots[index]) return null;
            if (draft.level < unlock.level) return `تُفتح هذه الأرض عند المستوى ${unlock.level}`;
            if (draft.coins < unlock.cost) return `تحتاج ${coinsText(unlock.cost)} لفتح هذه الأرض`;
            draft.coins -= unlock.cost;
            draft.plots[index] = { crop: null, plantedAt: null };
            return 'فتحت أرضًا جديدة';
        });
    }

    function build(tile: number, buildingId: BuildingId) {
        return commit((draft) => {
            const def = BUILDINGS_BY_ID[buildingId];
            if (!def) return null;
            if (draft.town[tile]) return 'هذا المكان مشغول';
            if (draft.level < def.level) return `${def.name} يُفتح عند المستوى ${def.level}`;
            if (draft.coins < def.cost) return `تحتاج ${coinsText(def.cost)} لبناء ${def.name}`;
            draft.coins -= def.cost;
            draft.xp += def.xp;
            draft.town[tile] = { id: def.id, level: 1, lastCollect: Date.now() };
            draft.stats.builds += 1;
            return `بنيت ${def.name} ${def.emoji}`;
        });
    }

    function collect(tile: number) {
        return commit((draft) => {
            const building = draft.town[tile];
            if (!building) return null;
            const def = BUILDINGS_BY_ID[building.id];
            const status = buildingStatus(building, Date.now());
            if (status.cycles < 1) return 'لم يأتِ ربح جديد بعد';
            draft.coins += status.gain;
            draft.xp += def.xp * Math.min(status.cycles, 3);
            draft.stats.collects += 1;
            const periodMs = def.every * 1000;
            building.lastCollect =
                status.cycles >= MAX_STORED_PAYOUTS
                    ? Date.now() - ((Date.now() - building.lastCollect) % periodMs)
                    : building.lastCollect + status.cycles * periodMs;
            return `+${coinsText(status.gain)} ${def.emoji}`;
        });
    }

    function collectAll() {
        return commit((draft) => {
            let coins = 0;
            let count = 0;
            draft.town.forEach((building) => {
                if (!building) return;
                const def = BUILDINGS_BY_ID[building.id];
                const status = buildingStatus(building, Date.now());
                if (status.cycles < 1) return;
                coins += status.gain;
                draft.xp += def.xp * Math.min(status.cycles, 3);
                draft.stats.collects += 1;
                const periodMs = def.every * 1000;
                building.lastCollect =
                    status.cycles >= MAX_STORED_PAYOUTS
                        ? Date.now() - ((Date.now() - building.lastCollect) % periodMs)
                        : building.lastCollect + status.cycles * periodMs;
                count += 1;
            });
            if (!count) return 'لا توجد أرباح جاهزة';
            draft.coins += coins;
            return `جمعت من ${count} مبانٍ · +${coinsText(coins)}`;
        });
    }

    function upgrade(tile: number) {
        return commit((draft) => {
            const building = draft.town[tile];
            if (!building) return null;
            const def = BUILDINGS_BY_ID[building.id];
            if (building.level >= MAX_BUILDING_LEVEL) return 'وصل إلى أقصى مستوى';
            const cost = upgradeCostFor(def, building.level);
            if (draft.coins < cost) return `الترقية تحتاج ${coinsText(cost)}`;
            draft.coins -= cost;
            draft.xp += Math.round(def.xp * 1.5);
            building.level += 1;
            draft.stats.upgrades += 1;
            return `ارتفع ${def.name} إلى المستوى ${building.level}`;
        });
    }

    function claimQuest(id: string, reward: number, title: string) {
        return commit((draft) => {
            if (draft.claimed.indexOf(id) >= 0) return null;
            draft.coins += reward;
            draft.xp += Math.round(reward / 2);
            draft.claimed.push(id);
            return `أنجزت مهمة: ${title} · +${coinsText(reward)}`;
        });
    }

    return {
        state,
        now,
        toasts,
        banner,
        storageProblem,
        actions: {
            plant,
            plantAll,
            harvest,
            harvestAll,
            unlockPlot,
            build,
            collect,
            collectAll,
            upgrade,
            claimQuest,
        },
    };
}

export type GameActions = ReturnType<typeof useGame>['actions'];
