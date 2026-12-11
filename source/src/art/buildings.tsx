import type { ReactElement } from 'react';
import type { BuildingId } from '../game/types';
import { C, INK } from './palette';

/**
 * Town illustrations. Every building is drawn in the same 64x64 box standing on
 * y=58, from the same palette and the same 2px brown outline, so the village
 * reads as one place.
 */

const SW = 1.8;

function Well() {
    return (
        <g>
            {/* stone ring */}
            <path d="M17 44 L47 44 L44 58 L20 58 Z" fill={C.stone} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
            <g stroke={C.stoneDark} strokeWidth="1.4" strokeLinecap="round">
                <line x1="22" y1="49" x2="42" y2="49" />
                <line x1="23" y1="53.5" x2="41" y2="53.5" />
                <line x1="28" y1="45" x2="27" y2="58" />
                <line x1="37" y1="45" x2="38" y2="58" />
            </g>
            {/* water */}
            <ellipse cx="32" cy="44" rx="15" ry="4.4" fill={C.blueDark} stroke={INK} strokeWidth={SW} />
            <ellipse cx="32" cy="44" rx="10.5" ry="2.8" fill={C.blue} />
            {/* posts */}
            <rect x="18.5" y="28" width="4" height="17" rx="1.6" fill={C.wood} stroke={INK} strokeWidth={SW} />
            <rect x="41.5" y="28" width="4" height="17" rx="1.6" fill={C.wood} stroke={INK} strokeWidth={SW} />
            {/* roof */}
            <path d="M32 14 L52 30 L12 30 Z" fill={C.red} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
            <path d="M32 14 L12 30 L32 30 Z" fill={C.redDark} opacity=".35" />
            {/* rope and bucket */}
            <line x1="32" y1="20" x2="32" y2="34" stroke={C.woodDark} strokeWidth="1.6" strokeLinecap="round" />
            <path d="M27.5 34 h9 l-1.4 6 h-6.2 Z" fill={C.woodLight} stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
        </g>
    );
}

function House() {
    return (
        <g>
            <rect x="38" y="16" width="6" height="12" rx="1.4" fill={C.redDark} stroke={INK} strokeWidth={SW} />
            <rect x="17" y="32" width="30" height="26" rx="2" fill={C.cream} stroke={INK} strokeWidth={SW} />
            <path d="M32 13 L53 32 L11 32 Z" fill={C.red} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
            <path d="M32 13 L11 32 L32 32 Z" fill={C.redDark} opacity=".32" />
            <rect x="27" y="43" width="10" height="15" rx="1.6" fill={C.woodDark} stroke={INK} strokeWidth="1.6" />
            <circle cx="34.5" cy="51" r="1.1" fill={C.gold} />
            <g>
                <rect x="19.5" y="37" width="7" height="7" rx="1" fill={C.blueLight} stroke={INK} strokeWidth="1.5" />
                <line x1="23" y1="37" x2="23" y2="44" stroke={INK} strokeWidth="1" />
                <line x1="19.5" y1="40.5" x2="26.5" y2="40.5" stroke={INK} strokeWidth="1" />
            </g>
            <g>
                <rect x="37.5" y="37" width="7" height="7" rx="1" fill={C.blueLight} stroke={INK} strokeWidth="1.5" />
                <line x1="41" y1="37" x2="41" y2="44" stroke={INK} strokeWidth="1" />
                <line x1="37.5" y1="40.5" x2="44.5" y2="40.5" stroke={INK} strokeWidth="1" />
            </g>
        </g>
    );
}

function Awning({ y, from, to }: { y: number; from: number; to: number }) {
    const width = to - from;
    const stripes = 5;
    const step = width / stripes;
    return (
        <g>
            {Array.from({ length: stripes }, (_, i) => (
                <rect
                    key={i}
                    x={from + i * step}
                    y={y}
                    width={step}
                    height={6}
                    fill={i % 2 === 0 ? C.red : C.cream}
                    stroke={INK}
                    strokeWidth="1.2"
                />
            ))}
            <g fill="none" stroke={INK} strokeWidth="1.2">
                {Array.from({ length: stripes }, (_, i) => (
                    <circle key={i} cx={from + i * step + step / 2} cy={y + 6} r={step / 2} fill={i % 2 === 0 ? C.red : C.cream} />
                ))}
            </g>
        </g>
    );
}

function Bakery() {
    return (
        <g>
            <rect x="15" y="32" width="34" height="26" rx="2" fill={C.cream} stroke={INK} strokeWidth={SW} />
            <path d="M32 13 L50 31 L14 31 Z" fill={C.orange} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
            <path d="M32 13 L14 31 L32 31 Z" fill={C.orangeDark} opacity=".34" />
            {/* big loaf on the wall */}
            <g>
                <ellipse cx="23.5" cy="40" rx="7.4" ry="4.4" fill={C.gold} stroke={INK} strokeWidth="1.8" transform="rotate(-14 23.5 40)" />
                <g stroke={C.goldDark} strokeWidth="1.2" strokeLinecap="round">
                    <line x1="19.5" y1="39" x2="21.5" y2="41.4" />
                    <line x1="23" y1="37.6" x2="25" y2="40" />
                    <line x1="26.5" y1="36.6" x2="28.5" y2="39" />
                </g>
            </g>
            {/* oven door */}
            <path d="M24 58 L24 47 C24 43.6 27 42 32 42 C37 42 40 43.6 40 47 L40 58 Z" fill={C.woodDark} stroke={INK} strokeWidth="1.6" />
            <ellipse cx="32" cy="50.5" rx="5" ry="2.6" fill={C.orange} opacity=".85" />
            <rect x="42.5" y="38" width="6" height="6" rx="1" fill={C.blueLight} stroke={INK} strokeWidth="1.4" />
        </g>
    );
}

function Barn() {
    return (
        <g>
            <rect x="13" y="30" width="38" height="28" rx="1.6" fill={C.red} stroke={INK} strokeWidth={SW} />
            <path d="M13 30 L20 16 L44 16 L51 30 Z" fill={C.redDark} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
            <path d="M20 16 L44 16 L46 21 L18 21 Z" fill={C.cream} opacity=".55" />
            {/* big door with X brace */}
            <rect x="23" y="39" width="18" height="19" rx="1.6" fill={C.cream} stroke={INK} strokeWidth="1.6" />
            <g stroke={C.woodDark} strokeWidth="1.6" strokeLinecap="round">
                <line x1="24.5" y1="40.5" x2="39.5" y2="56.5" />
                <line x1="39.5" y1="40.5" x2="24.5" y2="56.5" />
            </g>
            <rect x="18" y="34" width="6" height="6" rx="1" fill={C.blueLight} stroke={INK} strokeWidth="1.4" />
            <rect x="40" y="34" width="6" height="6" rx="1" fill={C.blueLight} stroke={INK} strokeWidth="1.4" />
            {/* hay */}
            <rect x="7" y="48" width="7" height="10" rx="1.4" fill={C.goldLight} stroke={INK} strokeWidth="1.4" />
            <g stroke={C.goldDark} strokeWidth="1" strokeLinecap="round">
                <line x1="7.5" y1="51" x2="13.5" y2="51" />
                <line x1="7.5" y1="55" x2="13.5" y2="55" />
            </g>
        </g>
    );
}

function Market() {
    return (
        <g>
            <rect x="12" y="42" width="40" height="16" rx="1.6" fill={C.wood} stroke={INK} strokeWidth={SW} />
            <rect x="12" y="42" width="40" height="4.5" rx="1.4" fill={C.woodLight} stroke={INK} strokeWidth="1.2" />
            <rect x="13.5" y="30" width="3.4" height="13" fill={C.woodDark} stroke={INK} strokeWidth="1.2" />
            <rect x="47" y="30" width="3.4" height="13" fill={C.woodDark} stroke={INK} strokeWidth="1.2" />
            <Awning y={22} from={9} to={55} />
            {/* crates of produce */}
            <rect x="17" y="34" width="13" height="9" rx="1.2" fill={C.woodLight} stroke={INK} strokeWidth="1.4" />
            <circle cx="21" cy="36.5" r="2.4" fill={C.red} stroke={INK} strokeWidth="1.1" />
            <circle cx="26.5" cy="36" r="2.4" fill={C.orange} stroke={INK} strokeWidth="1.1" />
            <rect x="34" y="33" width="13" height="10" rx="1.2" fill={C.woodLight} stroke={INK} strokeWidth="1.4" />
            <g fill={C.orange} stroke={INK} strokeWidth="1.1">
                <path d="M37 42 L36 36.5 L39 36.5 Z" />
                <path d="M41 42 L40 36 L43 36 Z" />
            </g>
            <g fill={C.greenDark}>
                <ellipse cx="37.5" cy="35" rx="2.2" ry="1.3" />
                <ellipse cx="41.5" cy="34.6" rx="2.2" ry="1.3" />
            </g>
        </g>
    );
}

function Cafe() {
    return (
        <g>
            <rect x="15" y="30" width="34" height="28" rx="2" fill={C.cream} stroke={INK} strokeWidth={SW} />
            <Awning y={24} from={11} to={53} />
            {/* cup sign */}
            <circle cx="32" cy="14" r="7.5" fill={C.white} stroke={INK} strokeWidth={SW} />
            <path d="M28 12 h6 v3.5 a3 3 0 0 1 -6 0 Z" fill={C.woodDark} stroke={INK} strokeWidth="1.2" />
            <path d="M34 12.6 h1.6 a1.6 1.6 0 0 1 0 3.2 h-1.6" fill="none" stroke={INK} strokeWidth="1.1" />
            <path d="M29.5 9.5 c0 -1 1 -1 1 -2" fill="none" stroke={C.stoneDark} strokeWidth="1.1" strokeLinecap="round" />
            {/* window */}
            <rect x="19" y="34" width="14" height="11" rx="1.2" fill={C.blueLight} stroke={INK} strokeWidth="1.5" />
            <line x1="26" y1="34" x2="26" y2="45" stroke={INK} strokeWidth="1" />
            <line x1="19" y1="39.5" x2="33" y2="39.5" stroke={INK} strokeWidth="1" />
            {/* door */}
            <rect x="37" y="38" width="9" height="20" rx="1.4" fill={C.woodDark} stroke={INK} strokeWidth="1.6" />
            <circle cx="44" cy="48" r="1" fill={C.gold} />
            <rect x="17" y="49" width="10" height="4" rx="1" fill={C.wood} stroke={INK} strokeWidth="1.2" />
        </g>
    );
}

const ART: Record<BuildingId, () => ReactElement> = {
    well: Well,
    house: House,
    bakery: Bakery,
    barn: Barn,
    market: Market,
    cafe: Cafe,
};

export function BuildingArt({ id, className }: { id: BuildingId; className?: string }) {
    const Art = ART[id];
    return (
        <svg viewBox="0 0 64 64" className={`art ${className || ''}`} aria-hidden="true" focusable="false">
            <ellipse cx="32" cy="58" rx="20" ry="2.8" fill={INK} opacity=".13" />
            <g transform="translate(32 58) scale(1.05) translate(-32 -58)">
                <Art />
            </g>
        </svg>
    );
}

/** An empty farm plot: tilled soil, furrows and a few seeds waiting. */
export function EmptyFarmArt({ className }: { className?: string }) {
    return (
        <svg viewBox="0 0 64 64" className={`art ${className || ''}`} aria-hidden="true" focusable="false">
            <path
                d="M5 42 C5 35 59 35 59 42 C59 51 52 57 32 57 C12 57 5 51 5 42 Z"
                fill={C.soil}
                stroke={INK}
                strokeWidth={SW}
                strokeLinejoin="round"
            />
            <path d="M9 40 C18 36 46 36 55 40" fill="none" stroke={C.soilLight} strokeWidth="2.4" strokeLinecap="round" />
            <g stroke={C.soilDark} strokeWidth="2" strokeLinecap="round" fill="none">
                <path d="M12 46 C22 43 42 43 52 46" />
                <path d="M15 52 C24 50 40 50 49 52" />
            </g>
            <g fill={C.goldLight} stroke={C.goldDark} strokeWidth="1.1">
                <ellipse cx="22" cy="45" rx="2.6" ry="1.7" />
                <ellipse cx="32" cy="44" rx="2.6" ry="1.7" />
                <ellipse cx="42" cy="45" rx="2.6" ry="1.7" />
            </g>
            <g>
                <path d="M46 30 L46 39" stroke={C.greenDeep} strokeWidth="2.6" strokeLinecap="round" />
                <path d="M46 32 C42 32 39 29 39 25.6 C43 25.6 46 28 46 32 Z" fill={C.green} stroke={INK} strokeWidth="1.5" strokeLinejoin="round" />
                <path d="M46 30 C46 26.4 49 24 52.4 24 C52.4 27.8 49.4 30 46 30 Z" fill={C.greenLight} stroke={INK} strokeWidth="1.5" strokeLinejoin="round" />
            </g>
        </svg>
    );
}

/** An empty town plot: a grassy lot with a building sign. */
export function EmptyTownArt({ className }: { className?: string }) {
    return (
        <svg viewBox="0 0 64 64" className={`art ${className || ''}`} aria-hidden="true" focusable="false">
            <path
                d="M2 48 C8 37 56 37 62 48 C56 57 8 57 2 48 Z"
                fill={C.green}
                stroke={INK}
                strokeWidth={SW}
                strokeLinejoin="round"
            />
            <path d="M7 47 C14 40 50 40 57 47" fill="none" stroke={C.greenLight} strokeWidth="2.2" strokeLinecap="round" />
            <g>
                <rect x="29.5" y="20" width="5" height="30" rx="1.4" fill={C.wood} stroke={INK} strokeWidth="1.6" />
                <rect x="15" y="10" width="34" height="18" rx="2.6" fill={C.cream} stroke={INK} strokeWidth="2" />
                <g stroke={C.woodDark} strokeWidth="2.6" strokeLinecap="round">
                    <line x1="22" y1="16" x2="22" y2="22" />
                    <line x1="32" y1="16" x2="32" y2="22" />
                    <line x1="42" y1="16" x2="42" y2="22" />
                </g>
                <circle cx="17.5" cy="12.5" r="1.1" fill={C.stoneDark} />
                <circle cx="46.5" cy="12.5" r="1.1" fill={C.stoneDark} />
            </g>
            <g fill={C.greenLight} stroke={C.greenDark} strokeWidth="1">
                <ellipse cx="13" cy="50" rx="3.4" ry="2" />
                <ellipse cx="51" cy="50" rx="3.4" ry="2" />
            </g>
        </svg>
    );
}

/** A locked plot: a fenced-off patch of soil with a padlock. */
export function LockedArt({ className }: { className?: string }) {
    return (
        <svg viewBox="0 0 64 64" className={`art ${className || ''}`} aria-hidden="true" focusable="false">
            <path
                d="M6 46 C6 40 58 40 58 46 C58 53 51 57 32 57 C13 57 6 53 6 46 Z"
                fill={C.soil}
                stroke={INK}
                strokeWidth={SW}
                strokeLinejoin="round"
            />
            <g stroke={INK} strokeWidth="1.6" strokeLinejoin="round">
                <rect x="12" y="22" width="6" height="33" rx="2" fill={C.woodLight} />
                <rect x="46" y="22" width="6" height="33" rx="2" fill={C.woodLight} />
                <rect x="6" y="28" width="52" height="5.5" rx="2.2" fill={C.wood} />
                <rect x="6" y="42" width="52" height="5.5" rx="2.2" fill={C.wood} />
            </g>
            <g>
                <path d="M25 26 v-4.5 a7 7 0 0 1 14 0 v4.5" fill="none" stroke={INK} strokeWidth="3.4" strokeLinecap="round" />
                <rect x="21" y="25" width="22" height="17" rx="3.4" fill={C.gold} stroke={INK} strokeWidth="2" />
                <circle cx="32" cy="31.5" r="2.6" fill={C.goldDark} />
                <rect x="30.8" y="32" width="2.4" height="5" rx="1.2" fill={C.goldDark} />
            </g>
        </svg>
    );
}
