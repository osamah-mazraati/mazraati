import { levelProgress } from '../game/engine';
import type { GameState } from '../game/types';

/** Coins, level and the experience bar, always visible above the tabs. */
export function Hud({ state }: { state: GameState }) {
    const progress = levelProgress(state.xp);
    const percent = Math.round(progress.ratio * 100);

    return (
        <div className="farm-hud">
            <div className="farm-hud-row">
                <div className="farm-chip">
                    <span aria-hidden="true">🪙</span>
                    <span>{state.coins}</span>
                    <span className="farm-chip-label">عملة</span>
                </div>
                <div className="farm-chip">
                    <span aria-hidden="true">⭐</span>
                    <span>المستوى {state.level}</span>
                </div>
            </div>
            <div className="farm-xp-row">
                <span className="farm-chip-label">الخبرة</span>
                <div
                    className="farm-bar"
                    role="progressbar"
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={percent}
                    aria-label="شريط الخبرة"
                >
                    <span style={{ width: `${percent}%` }} />
                </div>
                <span className="farm-chip-label">
                    {progress.next === null ? 'أعلى مستوى' : `${progress.into}/${progress.span}`}
                </span>
            </div>
        </div>
    );
}
