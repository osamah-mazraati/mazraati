import { QUESTS } from '../game/content';
import { coinsText, nextPlotUnlock, questProgress, upcomingUnlocks } from '../game/engine';
import type { GameActions } from '../game/useGame';
import type { GameState } from '../game/types';
import { CheckIcon, CoinIcon, RewardIcon } from '../art/icons';

interface Props {
    state: GameState;
    actions: GameActions;
}

export function QuestsTab({ state, actions }: Props) {
    const unlocks = upcomingUnlocks(state.level);
    const next = nextPlotUnlock(state);

    const stats = [
        { label: 'المحاصيل المحصودة', value: state.stats.harvests },
        { label: 'البذور المزروعة', value: state.stats.plants },
        { label: 'المباني المبنية', value: state.stats.builds },
        { label: 'مرات جمع الأرباح', value: state.stats.collects },
        { label: 'الترقيات', value: state.stats.upgrades },
    ];

    return (
        <>
            <div className="farm-section">
                <div className="farm-section-head">
                    <span className="farm-section-title">مهام القرية</span>
                    <span className="farm-section-hint">
                        {state.claimed.length} من {QUESTS.length} مكتملة
                    </span>
                </div>
                {QUESTS.map((quest) => {
                    const status = questProgress(quest, state);
                    return (
                        <div key={quest.id} className={`farm-quest${status.claimed ? ' is-done' : ''}`}>
                            <div className="farm-quest-top">
                                <span className="farm-quest-title">{quest.title}</span>
                                <span className="farm-quest-reward">
                                    <CoinIcon className="reward-icon" />
                                    <bdi>+{quest.reward}</bdi>
                                </span>
                            </div>
                            <div className="farm-bar">
                                <span style={{ width: `${Math.round((status.progress / quest.target) * 100)}%` }} />
                            </div>
                            <div className="farm-quest-top">
                                <span className="farm-stat">
                                    {status.progress} من {quest.target}
                                </span>
                                <button
                                    type="button"
                                    className="farm-quest-btn"
                                    disabled={!status.done || status.claimed}
                                    onClick={() => actions.claimQuest(quest.id, quest.reward, quest.title)}
                                >
                                    {status.claimed ? (
                                        <>
                                            <CheckIcon className="quest-btn-icon" />
                                            تم
                                        </>
                                    ) : status.done ? (
                                        <>
                                            <RewardIcon className="quest-btn-icon" />
                                            خذ المكافأة
                                        </>
                                    ) : (
                                        'لم تكتمل'
                                    )}
                                </button>
                            </div>
                        </div>
                    );
                })}
            </div>

            <div className="farm-section">
                <div className="farm-section-head">
                    <span className="farm-section-title">ما القادم</span>
                </div>
                <p className="farm-note">
                    {unlocks.length
                        ? `يفتح المستوى ${state.level + 1}: ${unlocks.join('، ')}.`
                        : `المستوى ${state.level + 1} يمنحك مكافأة عملات.`}
                </p>
                {next ? (
                    <p className="farm-note">
                        الأرض التالية في المزرعة: {coinsText(next.cost)} عند المستوى {next.level}.
                    </p>
                ) : null}
            </div>

            <div className="farm-section">
                <div className="farm-section-head">
                    <span className="farm-section-title">حصيلتك</span>
                </div>
                {stats.map((stat) => (
                    <div key={stat.label} className="farm-quest-top">
                        <span className="farm-note">{stat.label}</span>
                        <span className="farm-stat">{stat.value}</span>
                    </div>
                ))}
            </div>
        </>
    );
}
