import { useState } from 'react';
import { BUILDINGS, BUILDINGS_BY_ID, MAX_BUILDING_LEVEL } from '../game/content';
import {
    buildingStatus,
    coinsText,
    formatDuration,
    formatWait,
    incomeFor,
    plotsText,
    upgradeCostFor,
} from '../game/engine';
import type { GameActions, Toast } from '../game/useGame';
import type { GameState } from '../game/types';

interface Props {
    state: GameState;
    now: number;
    toasts: Toast[];
    actions: GameActions;
}

export function TownTab({ state, now, toasts, actions }: Props) {
    const [buildTarget, setBuildTarget] = useState<number | null>(null);
    const [infoTile, setInfoTile] = useState<number | null>(null);

    const statuses = state.town.map((building) => buildingStatus(building, now));
    const readyCount = statuses.filter((status) => status.cycles > 0).length;
    const emptyTiles = state.town.filter((building) => !building).length;
    const info = infoTile !== null ? state.town[infoTile] : null;

    const emptyText = plotsText(emptyTiles);

    return (
        <>
            <p className="farm-lead">
                كل مبنى يمنحك عملات كل فترة. اضغط على أرض فارغة وابنِ، ثم عُد لجمع الأرباح.
            </p>

            <div className="farm-grid-wrap">
                <div className="farm-toasts" aria-live="polite">
                    {toasts.map((item) => (
                        <span key={item.id} className="farm-toast">{item.text}</span>
                    ))}
                </div>
                <div className="farm-grid">
                {state.town.map((building, index) => {
                    const status = statuses[index];

                    if (!building) {
                        return (
                            <button
                                key={index}
                                type="button"
                                className="farm-tile is-empty is-town"
                                onClick={() => {
                                    setBuildTarget(index);
                                    setInfoTile(null);
                                }}
                                aria-label={`أرض فارغة في القرية رقم ${index + 1}، ابنِ فيها`}
                            >
                                <span className="farm-emoji" aria-hidden="true">🏗️</span>
                                <span className="farm-tile-strong">ابنِ</span>
                            </button>
                        );
                    }

                    const def = BUILDINGS_BY_ID[building.id];
                    const ready = status.cycles > 0;

                    return (
                        <button
                            key={index}
                            type="button"
                            className={`farm-tile is-town${ready ? ' is-ready' : ''}`}
                            onClick={() => {
                                if (ready) {
                                    actions.collect(index);
                                } else {
                                    setInfoTile(index);
                                    setBuildTarget(null);
                                }
                            }}
                            aria-label={
                                ready
                                    ? `اجمع ${coinsText(status.gain)} من ${def.name}`
                                    : `${def.name}، المستوى ${building.level}`
                            }
                        >
                            {ready ? <span className="farm-badge">+{status.gain}</span> : null}
                            <span className="farm-emoji" aria-hidden="true">{def.emoji}</span>
                            <span className="farm-tile-strong">{def.name} {building.level}</span>
                            <span className="farm-tile-time">
                                {ready ? 'اجمع' : formatDuration(status.remain)}
                            </span>
                        </button>
                    );
                })}
                </div>
            </div>

            <div className="farm-row">
                <button
                    type="button"
                    className="farm-btn"
                    disabled={readyCount === 0}
                    onClick={() => actions.collectAll()}
                >
                    {readyCount > 0 ? `اجمع الكل (${readyCount})` : 'اجمع الكل'}
                </button>
            </div>

            {buildTarget !== null ? (
                <div className="farm-panel">
                    <div className="farm-panel-title">اختر مبنى للأرض {buildTarget + 1}</div>
                    {BUILDINGS.map((building) => {
                        const locked = state.level < building.level;
                        const poor = state.coins < building.cost;
                        return (
                            <button
                                key={building.id}
                                type="button"
                                className="farm-option"
                                disabled={locked || poor}
                                onClick={() => {
                                    actions.build(buildTarget, building.id);
                                    setBuildTarget(null);
                                }}
                            >
                                <span className="farm-option-emoji" aria-hidden="true">{building.emoji}</span>
                                <span className="farm-option-body">
                                    <span className="farm-option-name">{building.name}</span>
                                    <span className="farm-option-meta">
                                        {coinsText(building.income)} كل {formatWait(building.every)}
                                    </span>
                                </span>
                                <span className="farm-option-price">
                                    {locked ? `المستوى ${building.level}` : `${building.cost} 🪙`}
                                </span>
                            </button>
                        );
                    })}
                    <button type="button" className="farm-panel-close" onClick={() => setBuildTarget(null)}>
                        إلغاء
                    </button>
                </div>
            ) : null}

            {info && infoTile !== null ? (
                <div className="farm-panel">
                    <div className="farm-panel-title">
                        {BUILDINGS_BY_ID[info.id].emoji} {BUILDINGS_BY_ID[info.id].name} · المستوى {info.level}
                    </div>
                    <p className="farm-note">
                        {BUILDINGS_BY_ID[info.id].blurb} الدخل: {coinsText(incomeFor(BUILDINGS_BY_ID[info.id], info.level))} كل{' '}
                        {formatWait(BUILDINGS_BY_ID[info.id].every)}. الربح التالي بعد {formatDuration(statuses[infoTile].remain)}.
                    </p>
                    <div className="farm-row">
                        <button
                            type="button"
                            className="farm-btn"
                            disabled={info.level >= MAX_BUILDING_LEVEL || state.coins < upgradeCostFor(BUILDINGS_BY_ID[info.id], info.level)}
                            onClick={() => actions.upgrade(infoTile)}
                        >
                            {info.level >= MAX_BUILDING_LEVEL
                                ? 'أقصى مستوى'
                                : `ترقية · ${upgradeCostFor(BUILDINGS_BY_ID[info.id], info.level)} 🪙`}
                        </button>
                        <button type="button" className="farm-btn is-ghost" onClick={() => setInfoTile(null)}>
                            تم
                        </button>
                    </div>
                </div>
            ) : null}

            <p className="farm-note">
                {emptyTiles > 0
                    ? `لديك ${emptyText} فارغة في القرية.`
                    : 'القرية مكتملة. طوّر المباني ليزيد الدخل.'}
            </p>
        </>
    );
}
