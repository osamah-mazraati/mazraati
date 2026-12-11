import { C, INK } from './palette';

/**
 * Interface icons, drawn at a 24-unit box with the same 1.6px brown outline as
 * the illustrations so buttons and chips match the world art.
 */

const STROKE = { stroke: INK, strokeWidth: 1.6, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const };

const cls = (extra?: string) => `icon ${extra || ''}`;

export function CoinIcon({ className }: { className?: string }) {
    return (
        <svg viewBox="0 0 24 24" className={cls(className)} aria-hidden="true" focusable="false">
            <circle cx="12" cy="12" r="9.6" fill={C.goldDark} {...STROKE} />
            <circle cx="12" cy="11.2" r="8" fill={C.gold} stroke="none" />
            <circle cx="12" cy="11.2" r="5.2" fill="none" stroke={C.goldDark} strokeWidth="1.5" />
            <path d="M12 6.6 L13.1 9.6 L16.2 9.8 L13.8 11.9 L14.5 14.9 L12 13.3 L9.5 14.9 L10.2 11.9 L7.8 9.8 L10.9 9.6 Z" fill={C.goldLight} stroke={C.goldDark} strokeWidth="0.7" />
            <ellipse cx="8.6" cy="7.4" rx="1.5" ry="1" fill={C.white} opacity=".55" transform="rotate(-35 8.6 7.4)" />
        </svg>
    );
}

export function XpIcon({ className }: { className?: string }) {
    return (
        <svg viewBox="0 0 24 24" className={cls(className)} aria-hidden="true" focusable="false">
            <path
                d="M12 2.6 L14.7 9.1 L21.6 9.6 L16.3 14.1 L17.9 20.8 L12 17.1 L6.1 20.8 L7.7 14.1 L2.4 9.6 L9.3 9.1 Z"
                fill={C.gold}
                {...STROKE}
            />
            <path d="M12 6.4 L13.6 10.4 L17.8 10.7 L14.5 13.4 L15.6 17.5 L12 15.2 L8.4 17.5 L9.5 13.4 L6.2 10.7 L10.4 10.4 Z" fill={C.goldLight} stroke="none" />
        </svg>
    );
}

export function LevelIcon({ className }: { className?: string }) {
    return (
        <svg viewBox="0 0 24 24" className={cls(className)} aria-hidden="true" focusable="false">
            <path d="M12 2.4 L20 5.4 L20 12 C20 17 16.4 20.4 12 21.8 C7.6 20.4 4 17 4 12 L4 5.4 Z" fill={C.green} {...STROKE} />
            <path d="M12 2.4 L20 5.4 L20 12 C20 13.6 19.6 15 18.8 16.2 L12 18.4 Z" fill={C.greenDark} opacity=".45" />
            <path d="M8.6 12.2 L11 14.6 L15.6 9.6" fill="none" stroke={C.white} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}

export function FarmTabIcon({ className }: { className?: string }) {
    return (
        <svg viewBox="0 0 24 24" className={cls(className)} aria-hidden="true" focusable="false">
            <path d="M3 21 L3 10.4 L12 3.6 L21 10.4 L21 21 Z" fill={C.red} {...STROKE} />
            <path d="M3 10.4 L12 3.6 L12 10.4 Z" fill={C.redDark} opacity=".35" />
            <rect x="9" y="14" width="6" height="7" fill={C.cream} {...STROKE} />
            <path d="M9 14 L12 11.6 L15 14" fill={C.cream} stroke={INK} strokeWidth="1.4" strokeLinejoin="round" />
            <rect x="15.5" y="12" width="3" height="3" rx=".6" fill={C.blueLight} stroke={INK} strokeWidth="1.1" />
        </svg>
    );
}

export function TownTabIcon({ className }: { className?: string }) {
    return (
        <svg viewBox="0 0 24 24" className={cls(className)} aria-hidden="true" focusable="false">
            <path d="M2 21 L2 13 L7 9 L12 13 L12 21 Z" fill={C.cream} {...STROKE} />
            <path d="M2 13 L7 9 L12 13 Z" fill={C.red} {...STROKE} />
            <rect x="5.6" y="15.4" width="2.8" height="5.6" fill={C.woodDark} stroke={INK} strokeWidth="1.2" />
            <path d="M12 21 L12 11 L17 7 L22 11 L22 21 Z" fill={C.cream} {...STROKE} />
            <path d="M12 11 L17 7 L22 11 Z" fill={C.red} {...STROKE} />
            <rect x="15.6" y="14" width="2.8" height="2.8" fill={C.blueLight} stroke={INK} strokeWidth="1.2" />
        </svg>
    );
}

export function QuestsTabIcon({ className }: { className?: string }) {
    return (
        <svg viewBox="0 0 24 24" className={cls(className)} aria-hidden="true" focusable="false">
            <rect x="4" y="4.2" width="16" height="17.4" rx="2.4" fill={C.cream} {...STROKE} />
            <rect x="8.4" y="2" width="7.2" height="4.4" rx="1.6" fill={C.stone} {...STROKE} />
            <path d="M7.6 11.4 L10.2 14 L16.4 8.4" fill="none" stroke={C.greenDark} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            <g stroke={C.stoneDark} strokeWidth="1.5" strokeLinecap="round">
                <line x1="7.6" y1="16.6" x2="16.4" y2="16.6" />
                <line x1="7.6" y1="19.2" x2="13.2" y2="19.2" />
            </g>
        </svg>
    );
}

export function HarvestIcon({ className }: { className?: string }) {
    return (
        <svg viewBox="0 0 24 24" className={cls(className)} aria-hidden="true" focusable="false">
            <g>
                <path d="M11.4 3.4 C11.4 2.2 12.2 1.8 12.6 1.8 C13 1.8 13.8 2.2 13.8 3.4" fill="none" stroke={C.greenDark} strokeWidth="1.6" strokeLinecap="round" />
                <ellipse cx="12.6" cy="5.6" rx="1.9" ry="3.2" fill={C.goldLight} {...STROKE} />
                <ellipse cx="9" cy="7.6" rx="1.5" ry="2.6" fill={C.gold} {...STROKE} transform="rotate(-24 9 7.6)" />
                <ellipse cx="16.2" cy="7.6" rx="1.5" ry="2.6" fill={C.gold} {...STROKE} transform="rotate(24 16.2 7.6)" />
            </g>
            <path d="M3.4 11.6 L20.6 11.6 L18.4 20 C18.2 20.9 17.4 21.6 16.5 21.6 L7.5 21.6 C6.6 21.6 5.8 20.9 5.6 20 Z" fill={C.woodLight} {...STROKE} />
            <g stroke={C.woodDark} strokeWidth="1.3" strokeLinecap="round">
                <line x1="8.2" y1="14" x2="8.8" y2="19" />
                <line x1="12" y1="14" x2="12" y2="19" />
                <line x1="15.8" y1="14" x2="15.2" y2="19" />
            </g>
            <path d="M5 11.6 L19 11.6" stroke={C.woodDark} strokeWidth="2" strokeLinecap="round" />
        </svg>
    );
}

export function PlantIcon({ className }: { className?: string }) {
    return (
        <svg viewBox="0 0 24 24" className={cls(className)} aria-hidden="true" focusable="false">
            <path d="M12 13.4 L12 20.4" fill="none" stroke={C.greenDeep} strokeWidth="2.2" strokeLinecap="round" />
            <path
                d="M12 14.6 C8.4 14.6 5.6 12 5.6 8.6 C9.2 8.6 12 11.2 12 14.6 Z"
                fill={C.green}
                {...STROKE}
            />
            <path
                d="M12 13 C12 9.2 14.8 6.4 18.4 6.4 C18.4 10.2 15.6 13 12 13 Z"
                fill={C.greenLight}
                {...STROKE}
            />
            <path d="M5.4 20.6 C7 18.6 17 18.6 18.6 20.6 C17 22.2 7 22.2 5.4 20.6 Z" fill={C.soil} {...STROKE} />
        </svg>
    );
}

export function CollectIcon({ className }: { className?: string }) {
    return (
        <svg viewBox="0 0 24 24" className={cls(className)} aria-hidden="true" focusable="false">
            <ellipse cx="12" cy="17.4" rx="8.4" ry="3.4" fill={C.goldDark} {...STROKE} />
            <ellipse cx="12" cy="14.6" rx="8.4" ry="3.4" fill={C.gold} {...STROKE} />
            <ellipse cx="12" cy="11.8" rx="8.4" ry="3.4" fill={C.goldLight} {...STROKE} />
            <ellipse cx="12" cy="10.6" rx="4.6" ry="1.6" fill={C.gold} stroke={C.goldDark} strokeWidth="1" />
            <path d="M12 5.6 L13.1 8.2 L16 8.4 L13.8 10.2 L14.4 13 L12 11.5 L9.6 13 L10.2 10.2 L8 8.4 L10.9 8.2 Z" fill={C.white} opacity=".85" />
        </svg>
    );
}

export function UpgradeIcon({ className }: { className?: string }) {
    return (
        <svg viewBox="0 0 24 24" className={cls(className)} aria-hidden="true" focusable="false">
            <circle cx="12" cy="12" r="9.6" fill={C.green} {...STROKE} />
            <path d="M12 6.6 L17 12.4 L13.9 12.4 L13.9 17.4 L10.1 17.4 L10.1 12.4 L7 12.4 Z" fill={C.white} stroke={INK} strokeWidth="1.2" strokeLinejoin="round" />
        </svg>
    );
}

export function BuildIcon({ className }: { className?: string }) {
    return (
        <svg viewBox="0 0 24 24" className={cls(className)} aria-hidden="true" focusable="false">
            <path d="M14.6 3.2 L20.8 9.4 L17.6 12.6 L11.4 6.4 Z" fill={C.stone} {...STROKE} />
            <path d="M11.4 6.4 L14.6 3.2 L16.6 5.2 L13.4 8.4 Z" fill={C.stoneDark} stroke={INK} strokeWidth="1.2" strokeLinejoin="round" />
            <path d="M12.4 9.6 L14.4 11.6 L7.6 18.4 C6.8 19.2 5.4 19.2 4.6 18.4 C3.8 17.6 3.8 16.2 4.6 15.4 Z" fill={C.wood} {...STROKE} />
        </svg>
    );
}

export function LockIcon({ className }: { className?: string }) {
    return (
        <svg viewBox="0 0 24 24" className={cls(className)} aria-hidden="true" focusable="false">
            <path d="M7.6 10.4 L7.6 7.6 A4.4 4.4 0 0 1 16.4 7.6 L16.4 10.4" fill="none" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
            <rect x="4.6" y="10" width="14.8" height="11.4" rx="2.6" fill={C.gold} {...STROKE} />
            <circle cx="12" cy="14.8" r="1.9" fill={C.goldDark} />
            <rect x="11.1" y="15" width="1.8" height="3.8" rx="0.9" fill={C.goldDark} />
        </svg>
    );
}

export function CheckIcon({ className }: { className?: string }) {
    return (
        <svg viewBox="0 0 24 24" className={cls(className)} aria-hidden="true" focusable="false">
            <circle cx="12" cy="12" r="9.4" fill={C.green} {...STROKE} />
            <path d="M7.4 12.2 L10.6 15.4 L16.8 8.8" fill="none" stroke={C.white} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}

export function RewardIcon({ className }: { className?: string }) {
    return (
        <svg viewBox="0 0 24 24" className={cls(className)} aria-hidden="true" focusable="false">
            <path d="M6.4 3.4 L17.6 3.4 L17.6 10.6 C17.6 14.4 15.2 17.2 12 18.4 C8.8 17.2 6.4 14.4 6.4 10.6 Z" fill={C.goldLight} {...STROKE} />
            <path d="M12 3.4 L17.6 3.4 L17.6 10.6 C17.6 14.4 15.2 17.2 12 18.4 Z" fill={C.gold} opacity=".7" />
            <path d="M12 6.2 L13.2 9 L16.2 9.2 L13.9 11.1 L14.6 14 L12 12.4 L9.4 14 L10.1 11.1 L7.8 9.2 L10.8 9 Z" fill={C.white} stroke={C.goldDark} strokeWidth="0.8" strokeLinejoin="round" />
            <path d="M9 19.4 L15 19.4 L15.6 21.6 L8.4 21.6 Z" fill={C.red} {...STROKE} />
        </svg>
    );
}

export function WaterIcon({ className }: { className?: string }) {
    return (
        <svg viewBox="0 0 24 24" className={cls(className)} aria-hidden="true" focusable="false">
            <path d="M12 2.6 C12 2.6 5.4 10.4 5.4 14.4 C5.4 18.2 8.4 21.2 12 21.2 C15.6 21.2 18.6 18.2 18.6 14.4 C18.6 10.4 12 2.6 12 2.6 Z" fill={C.blue} {...STROKE} />
            <ellipse cx="9.6" cy="14.6" rx="1.6" ry="2.4" fill={C.white} opacity=".6" transform="rotate(-20 9.6 14.6)" />
        </svg>
    );
}
