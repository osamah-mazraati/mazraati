import { levelProgress } from '../game/engine';
import type { GameState } from '../game/types';
import { CoinIcon, LevelIcon, XpIcon } from '../art/icons';

/** Coins, level and the experience bar, always visible above the tabs. */
export function Hud({ state }: { state: GameState }) {
    const progress = levelProgress(state.xp);
    const percent = Math.round(progress.ratio * 100);

    return (
        <div className="farm-hud">
            <div className="farm-hud-row">
                <div className="farm-chip">
                    <CoinIcon className="chip-icon" />
                    <span className="chip-value">{state.coins}</span>
                    <span className="farm-chip-label">عملة</span>
                </div>
                <div className="farm-chip">
                    <LevelIcon className="chip-icon" />
                    <span className="chip-value">المستوى {state.level}</span>
                </div>
            </div>
            <div className="farm-xp-row">
                <XpIcon className="chip-icon chip-icon-sm" />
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
