import { useState } from 'react';
import { CROPS, CROPS_BY_ID } from '../game/content';
import { coinsText, formatDuration, formatWait, nextPlotUnlock, plotStatus, plotUnlock } from '../game/engine';
import type { GameActions, Toast } from '../game/useGame';
import type { GameState } from '../game/types';
import { CropArt, stageFor } from '../art/crops';
import { EmptyFarmArt, LockedArt } from '../art/buildings';
import { CoinIcon, HarvestIcon, PlantIcon } from '../art/icons';

interface Props {
    state: GameState;
    now: number;
    toasts: Toast[];
    actions: GameActions;
}

export function FarmTab({ state, now, toasts, actions }: Props) {
    const [seedTarget, setSeedTarget] = useState<number | null>(null);

    const statuses = state.plots.map((plot) => plotStatus(plot, now));
    const readyCount = statuses.filter((status) => status.phase === 'ready').length;
    const emptyCount = statuses.filter((status) => status.phase === 'empty').length;
    const next = nextPlotUnlock(state);

    return (
        <>
            <p className="farm-lead">
                اضغط على أرض فارغة واختر البذرة. ينمو المحصول في الوقت الحقيقي، ويكمل نموه حتى لو أغلقت الصفحة.
            </p>

            <div className="farm-grid-wrap">
                <div className="farm-toasts" aria-live="polite">
                    {toasts.map((item) => (
                        <span key={item.id} className="farm-toast">{item.text}</span>
                    ))}
                </div>
                <div className="farm-grid">
                {state.plots.map((plot, index) => {
                    if (!plot) {
                        const unlock = plotUnlock(index);
                        const levelShort = state.level < unlock.level;
                        return (
                            <button
                                key={index}
                                type="button"
                                className="farm-tile is-locked"
                                onClick={() => actions.unlockPlot(index)}
                                aria-label={`أرض مقفلة، تُفتح عند المستوى ${unlock.level} مقابل ${coinsText(unlock.cost)}`}
                            >
                                <LockedArt className="tile-art" />
                                <span className="farm-tile-strong">{levelShort ? 'مقفلة' : 'أرض جديدة'}</span>
                                <span className="farm-tile-label">
                                    {levelShort ? `المستوى ${unlock.level}` : coinsText(unlock.cost)}
                                </span>
                            </button>
                        );
                    }

                    const status = statuses[index];
                    const crop = plot.crop ? CROPS_BY_ID[plot.crop] : null;

                    if (status.phase === 'empty' || !crop) {
                        return (
                            <button
                                key={index}
                                type="button"
                                className="farm-tile is-empty"
                                onClick={() => setSeedTarget(index)}
                                aria-label={`أرض فارغة رقم ${index + 1}، ازرع فيها`}
                            >
                                <EmptyFarmArt className="tile-art" />
                                <span className="farm-tile-strong">ازرع</span>
                            </button>
                        );
                    }

                    if (status.phase === 'ready') {
                        return (
                            <button
                                key={index}
                                type="button"
                                className="farm-tile is-ready"
                                onClick={() => actions.harvest(index)}
                                aria-label={`احصد ${crop.name}`}
                            >
                                <span className="farm-badge">
                                    <CoinIcon className="badge-icon" />
                                    {crop.sell}
                                </span>
                                <CropArt id={crop.id} stage={3} className="tile-art" />
                                <span className="farm-tile-strong">{crop.name}</span>
                                <span className="farm-tile-action">احصد</span>
                            </button>
                        );
                    }

                    return (
                        <button
                            key={index}
                            type="button"
                            className="farm-tile is-growing"
                            onClick={() => setSeedTarget(null)}
                            aria-label={`${crop.name} ينمو، بقي ${formatDuration(status.remain)}`}
                        >
                            <CropArt
                                id={crop.id}
                                stage={stageFor(status.progress, false)}
                                className="tile-art"
                            />
                            <span className="farm-tile-strong">{crop.name}</span>
                            <span className="farm-tile-time">{formatDuration(status.remain)}</span>
                            <span className="farm-tile-bar">
                                <span style={{ width: `${Math.round(status.progress * 100)}%` }} />
                            </span>
                        </button>
                    );
                })}
                </div>
            </div>

            <div className="farm-row">
                <button
                    type="button"
                    className="farm-btn is-gold"
                    disabled={readyCount === 0}
                    onClick={() => actions.harvestAll()}
                >
                    <HarvestIcon className="btn-icon" />
                    {readyCount > 0 ? `احصد الكل (${readyCount})` : 'احصد الكل'}
                </button>
                <button
                    type="button"
                    className="farm-btn is-green"
                    disabled={emptyCount === 0 || state.coins < 6}
                    onClick={() => actions.plantAll('wheat')}
                >
                    <PlantIcon className="btn-icon" />
                    ازرع قمحًا
                </button>
            </div>

            {seedTarget !== null ? (
                <div className="farm-panel">
                    <div className="farm-panel-title">اختر بذرة للأرض {seedTarget + 1}</div>
                    {CROPS.map((crop) => {
                        const locked = state.level < crop.level;
                        const poor = state.coins < crop.cost;
                        return (
                            <button
                                key={crop.id}
                                type="button"
                                className="farm-option"
                                disabled={locked || poor}
                                onClick={() => {
                                    actions.plant(seedTarget, crop.id);
                                    setSeedTarget(null);
                                }}
                            >
                                <CropArt id={crop.id} stage={3} className="option-art" />
                                <span className="farm-option-body">
                                    <span className="farm-option-name">{crop.name}</span>
                                    <span className="farm-option-meta">
                                        ينمو في {formatWait(crop.grow)} · يربح {coinsText(crop.sell)} · خبرة {crop.xp}
                                    </span>
                                </span>
                                <span className="farm-option-price">
                                    {locked ? (
                                        `المستوى ${crop.level}`
                                    ) : (
                                        <>
                                            {crop.cost}
                                            <CoinIcon className="price-icon" />
                                        </>
                                    )}
                                </span>
                            </button>
                        );
                    })}
                    <button type="button" className="farm-panel-close" onClick={() => setSeedTarget(null)}>
                        إلغاء
                    </button>
                </div>
            ) : null}

            <p className="farm-note">
                {next
                    ? `الأرض التالية تكلف ${coinsText(next.cost)} وتُفتح عند المستوى ${next.level}.`
                    : 'كل الأراضي مفتوحة. وسّع قريتك بالمباني.'}
            </p>
        </>
    );
}
