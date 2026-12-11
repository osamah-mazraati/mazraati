import { useState } from 'react';
import type { ReactElement } from 'react';
import { useGame } from './game/useGame';
import { Hud } from './ui/Hud';
import { FarmTab } from './ui/FarmTab';
import { TownTab } from './ui/TownTab';
import { QuestsTab } from './ui/QuestsTab';
import { FarmTabIcon, QuestsTabIcon, TownTabIcon } from './art/icons';

type Tab = 'farm' | 'town' | 'quests';

const TABS: { id: Tab; label: string; Icon: (props: { className?: string }) => ReactElement }[] = [
    { id: 'farm', label: 'المزرعة', Icon: FarmTabIcon },
    { id: 'town', label: 'القرية', Icon: TownTabIcon },
    { id: 'quests', label: 'المهام', Icon: QuestsTabIcon },
];

export function App() {
    const { state, now, toasts, banner, storageProblem, actions } = useGame();
    const [tab, setTab] = useState<Tab>('farm');

    return (
        <div className="app">
            <header className="app-head">
                <img className="app-mark" src="./icons/icon.svg" alt="" width={44} height={44} />
                <div>
                    <h1 className="app-title">مزرعتي</h1>
                    <p className="app-sub">لعبة مزرعة وقرية</p>
                </div>
            </header>

            <div className="farm-shell">
                <Hud state={state} />

                {banner ? <div className="farm-banner" role="status">{banner}</div> : null}

                <div className="farm-tabs" role="tablist" aria-label="أقسام اللعبة">
                    {TABS.map((item) => (
                        <button
                            key={item.id}
                            type="button"
                            role="tab"
                            aria-selected={tab === item.id}
                            onClick={() => setTab(item.id)}
                        >
                            <item.Icon className="tab-icon" />
                            {item.label}
                        </button>
                    ))}
                </div>

                <div className="farm-stage">
                    {tab === 'farm' ? <FarmTab state={state} now={now} toasts={toasts} actions={actions} /> : null}
                    {tab === 'town' ? <TownTab state={state} now={now} toasts={toasts} actions={actions} /> : null}
                    {tab === 'quests' ? <QuestsTab state={state} actions={actions} /> : null}
                </div>

                {storageProblem ? (
                    <p className="farm-note">
                        تعذّر حفظ تقدمك على هذا الجهاز، وسيبدأ من جديد إذا أغلقت اللعبة.
                    </p>
                ) : null}
            </div>

            <p className="app-foot">نسخة أولى قابلة للعب. يُحفظ تقدمك على هذا الجهاز.</p>
        </div>
    );
}
