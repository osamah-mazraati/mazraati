import type { ReactElement } from 'react';
import type { CropId } from '../game/types';
import { C, INK } from './palette';

/**
 * Crop illustrations. Every crop is drawn in a 64x64 box standing on y=58, and
 * every crop has four growth stages: 0 a sprout, 1 a young plant, 2 a full
 * plant with unripe fruit, 3 ripe and ready to harvest. The stage changes the
 * size, the leaf colour and the fruit, so a growing plot visibly changes.
 */

export type Stage = 0 | 1 | 2 | 3;

const SW = 1.8;
const STAGE_SCALE = [0.76, 0.87, 0.96, 1.06];

/** A pointed leaf with a centre vein, drawn pointing right from its origin. */
function Leaf({
    x,
    y,
    len,
    rot = 0,
    fill = C.green,
    vein = C.greenDark,
}: {
    x: number;
    y: number;
    len: number;
    rot?: number;
    fill?: string;
    vein?: string;
}) {
    const d = `M0 0 C${len * 0.3} ${-len * 0.62} ${len * 0.85} ${-len * 0.55} ${len} ${-len * 0.12} C${len * 0.72} ${len * 0.3} ${len * 0.28} ${len * 0.3} 0 0 Z`;
    return (
        <g transform={`translate(${x} ${y}) rotate(${rot})`}>
            <path d={d} fill={fill} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
            <path
                d={`M${len * 0.1} -1 C${len * 0.4} ${-len * 0.36} ${len * 0.72} ${-len * 0.32} ${len * 0.88} ${-len * 0.16}`}
                stroke={vein}
                strokeWidth="1.3"
                fill="none"
                strokeLinecap="round"
            />
        </g>
    );
}

/** One ear of wheat standing on a stalk tip at (x, y). */
function Ear({
    x,
    y,
    h,
    w,
    fill,
    dark,
    ripe,
}: {
    x: number;
    y: number;
    h: number;
    w: number;
    fill: string;
    dark: string;
    ripe: boolean;
}) {
    const cy = y - h;
    return (
        <g>
            {ripe ? (
                <g stroke={dark} strokeWidth="1.2" strokeLinecap="round" fill="none">
                    <path d={`M${x} ${cy - h} L${x - w * 1.1} ${cy - h - 5}`} />
                    <path d={`M${x} ${cy - h} L${x} ${cy - h - 6.5}`} />
                    <path d={`M${x} ${cy - h} L${x + w * 1.1} ${cy - h - 5}`} />
                </g>
            ) : null}
            <ellipse cx={x} cy={cy} rx={w} ry={h} fill={fill} stroke={INK} strokeWidth={SW} />
            <g stroke={dark} strokeWidth="1.2" strokeLinecap="round">
                <line x1={x - w * 0.65} y1={cy - h * 0.3} x2={x + w * 0.65} y2={cy - h * 0.3} />
                <line x1={x - w * 0.7} y1={cy + h * 0.15} x2={x + w * 0.7} y2={cy + h * 0.15} />
            </g>
        </g>
    );
}

const blade = (rx: number, tx: number, ty: number, bend: number) =>
    `M${rx} 56 Q${rx + bend} ${(56 + ty) / 2} ${tx} ${ty}`;

function Wheat({ stage }: { stage: Stage }) {
    if (stage <= 1) {
        const up = stage === 0 ? 33 : 25;
        const blades: [number, number, number, number][] =
            stage === 0
                ? [
                      [32, 32, up, 0],
                      [29, 23, up + 5, -3],
                      [35, 41, up + 5, 3],
                  ]
                : [
                      [32, 32, up, 0],
                      [29, 21, up + 8, -4],
                      [35, 43, up + 8, 4],
                      [30, 25, up + 13, -2],
                      [34, 39, up + 13, 2],
                  ];
        return (
            <g fill="none" strokeLinecap="round">
                {blades.map(([rx, tx, ty, bend], i) => (
                    <path
                        key={i}
                        d={blade(rx, tx, ty, bend)}
                        stroke={i === 0 ? C.greenDark : C.green}
                        strokeWidth={i === 0 ? 3.8 : 3.2}
                    />
                ))}
            </g>
        );
    }

    const ripe = stage === 3;
    const stalk = ripe ? '#e2a828' : C.greenDark;
    const earFill = ripe ? C.goldLight : C.greenLight;
    const earDark = ripe ? C.goldDark : C.greenDark;

    const stalks: { rx: number; tx: number; ty: number; bend: number; h: number; w: number }[] = [
        { rx: 30, tx: 24, ty: 40, bend: -2, h: 7, w: 3.2 },
        { rx: 34, tx: 40, ty: 40, bend: 2, h: 7, w: 3.2 },
        { rx: 29, tx: 19, ty: 30, bend: -4, h: 9, w: 3.9 },
        { rx: 35, tx: 45, ty: 30, bend: 4, h: 9, w: 3.9 },
        { rx: 32, tx: 32, ty: 22, bend: 0, h: 10.5, w: 4.7 },
    ];

    return (
        <g>
            <g fill="none" stroke={stalk} strokeLinecap="round">
                {stalks.map((s, i) => (
                    <path key={i} d={blade(s.rx, s.tx, s.ty, s.bend)} strokeWidth={i === 4 ? 3.4 : 2.8} />
                ))}
            </g>
            {stalks.map((s, i) => (
                <Ear
                    key={i}
                    x={s.tx}
                    y={s.ty}
                    h={s.h}
                    w={s.w}
                    fill={earFill}
                    dark={earDark}
                    ripe={ripe}
                />
            ))}
        </g>
    );
}

function Carrot({ stage }: { stage: Stage }) {
    const base = stage === 3 ? 40 : 43;
    const fronds =
        stage === 0
            ? [-140, -40]
            : stage === 1
              ? [-152, -110, -70, -28]
              : [-160, -124, -90, -56, -20];
    const len = stage === 0 ? 15 : stage === 1 ? 18 : 21;

    return (
        <g>
            {stage >= 2 ? (
                <g>
                    <path
                        d={
                            stage === 3
                                ? 'M24.5 39 C24 50 28 56.5 32 58.5 C36 56.5 40 50 39.5 39 Z'
                                : 'M28 42 C27.5 49 29.5 53 32 54.5 C34.5 53 36.5 49 36 42 Z'
                        }
                        fill={C.orange}
                        stroke={INK}
                        strokeWidth={SW}
                        strokeLinejoin="round"
                    />
                    <g stroke={C.orangeDark} strokeWidth="1.3" strokeLinecap="round">
                        <line x1={stage === 3 ? 27 : 29.5} y1="45" x2={stage === 3 ? 37 : 34.5} y2="45" />
                        <line x1={stage === 3 ? 28.5 : 30.5} y1="50" x2={stage === 3 ? 35.5 : 33.5} y2="50" />
                        <line x1={stage === 3 ? 30.5 : 31.5} y1="55" x2={stage === 3 ? 33.5 : 32.5} y2="55" />
                    </g>
                </g>
            ) : null}
            {fronds.map((rot, i) => (
                <Leaf
                    key={i}
                    x={32}
                    y={base}
                    len={len}
                    rot={rot}
                    fill={i % 2 === 0 ? C.green : C.greenLight}
                />
            ))}
        </g>
    );
}

function Tomato({ stage }: { stage: Stage }) {
    const leaves =
        stage === 0
            ? [-140, -40]
            : stage === 1
              ? [-155, -115, -65, -25]
              : [-165, -128, -95, -58, -18];
    const len = stage === 0 ? 15 : stage === 1 ? 19 : 22;
    const top = stage === 0 ? 44 : 41;
    const ripe = stage === 3;

    const fruits =
        stage < 2
            ? []
            : stage === 2
              ? [
                    { x: 24, y: 36, r: 5 },
                    { x: 41, y: 38, r: 4.6 },
                ]
              : [
                    { x: 21, y: 35, r: 6.4 },
                    { x: 42, y: 38, r: 5.6 },
                    { x: 32, y: 27, r: 6.6 },
                ];

    return (
        <g>
            <path d={`M32 56 L32 ${top - 4}`} stroke={C.greenDark} strokeWidth="3.4" strokeLinecap="round" fill="none" />
            {leaves.map((rot, i) => (
                <Leaf key={i} x={32} y={top} len={len} rot={rot} fill={i % 2 === 0 ? C.green : C.greenLight} />
            ))}
            {fruits.map((f, i) => (
                <g key={i}>
                    <circle
                        cx={f.x}
                        cy={f.y}
                        r={f.r}
                        fill={ripe ? C.red : '#8ed167'}
                        stroke={INK}
                        strokeWidth={SW}
                    />
                    <path
                        d={`M${f.x} ${f.y - f.r - 1.6} l2.2 2.8 l-2.2 -0.6 l-2.2 0.6 Z`}
                        fill={C.greenDark}
                        stroke={C.greenDark}
                        strokeWidth="1.4"
                        strokeLinejoin="round"
                    />
                    <ellipse
                        cx={f.x - f.r * 0.35}
                        cy={f.y - f.r * 0.35}
                        rx={f.r * 0.3}
                        ry={f.r * 0.22}
                        fill={C.white}
                        opacity=".75"
                    />
                </g>
            ))}
        </g>
    );
}

function Berry({ x, y, r }: { x: number; y: number; r: number }) {
    const d = `M${x} ${y - r} C${x + r} ${y - r} ${x + r} ${y} ${x + r * 0.55} ${y + r * 0.85} C${x + r * 0.25} ${y + r * 1.15} ${x - r * 0.25} ${y + r * 1.15} ${x - r * 0.55} ${y + r * 0.85} C${x - r} ${y} ${x - r} ${y - r} ${x} ${y - r} Z`;
    return (
        <g>
            <path d={d} fill={C.red} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
            <path
                d={`M${x - r * 0.7} ${y - r} l${r * 0.35} ${r * 0.6} l${r * 0.35} ${-r * 0.6} l${r * 0.35} ${r * 0.6} l${r * 0.35} ${-r * 0.6}`}
                fill={C.greenDark}
                stroke={C.greenDeep}
                strokeWidth="1.2"
                strokeLinejoin="round"
            />
            <g fill={C.goldLight}>
                <circle cx={x - r * 0.35} cy={y - r * 0.1} r={r * 0.12} />
                <circle cx={x + r * 0.3} cy={y + r * 0.05} r={r * 0.12} />
                <circle cx={x - r * 0.05} cy={y + r * 0.45} r={r * 0.12} />
                <circle cx={x + r * 0.45} cy={y + r * 0.55} r={r * 0.12} />
            </g>
            <ellipse cx={x - r * 0.4} cy={y - r * 0.45} rx={r * 0.22} ry={r * 0.16} fill={C.white} opacity=".65" />
        </g>
    );
}

function Strawberry({ stage }: { stage: Stage }) {
    const leaves =
        stage === 0
            ? [-150, -30]
            : stage === 1
              ? [-160, -120, -60, -20]
              : [-168, -136, -104, -76, -44, -12];
    const len = stage === 0 ? 14 : stage === 1 ? 16 : 17;

    return (
        <g>
            {leaves.map((rot, i) => (
                <Leaf
                    key={i}
                    x={32}
                    y={54}
                    len={len}
                    rot={rot}
                    fill={i % 2 === 0 ? C.green : C.greenLight}
                />
            ))}
            {stage === 2 ? (
                <g>
                    {[
                        { x: 22, y: 42 },
                        { x: 42, y: 45 },
                    ].map((f, i) => (
                        <g key={i}>
                            {[0, 72, 144, 216, 288].map((a) => (
                                <ellipse
                                    key={a}
                                    cx={f.x + Math.cos((a * Math.PI) / 180) * 2.6}
                                    cy={f.y + Math.sin((a * Math.PI) / 180) * 2.6}
                                    rx="2.3"
                                    ry="1.8"
                                    fill={C.white}
                                    stroke={C.creamDark}
                                    strokeWidth="0.9"
                                    transform={`rotate(${a} ${f.x + Math.cos((a * Math.PI) / 180) * 2.6} ${f.y + Math.sin((a * Math.PI) / 180) * 2.6})`}
                                />
                            ))}
                            <circle cx={f.x} cy={f.y} r="1.8" fill={C.gold} stroke={C.goldDark} strokeWidth="0.9" />
                        </g>
                    ))}
                </g>
            ) : null}
            {stage === 3 ? (
                <g>
                    <Berry x={22} y={41} r={7.4} />
                    <Berry x={42} y={45} r={6.2} />
                </g>
            ) : null}
        </g>
    );
}

function Corn({ stage }: { stage: Stage }) {
    const top = stage === 0 ? 33 : stage === 1 ? 25 : 13;
    const leafLen = stage === 0 ? 15 : stage === 1 ? 19 : 24;
    const ripe = stage === 3;

    return (
        <g>
            <path d={`M32 56 L32 ${top}`} stroke={C.greenDark} strokeWidth="3.8" strokeLinecap="round" fill="none" />
            {stage >= 1 ? (
                <>
                    <Leaf x={32} y={50} len={leafLen} rot={-152} fill={C.green} />
                    <Leaf x={32} y={43} len={leafLen} rot={-28} fill={C.greenLight} />
                </>
            ) : (
                <Leaf x={32} y={50} len={leafLen} rot={-140} fill={C.green} />
            )}
            {stage >= 2 ? <Leaf x={32} y={33} len={leafLen * 0.85} rot={-162} fill={C.green} /> : null}
            {stage >= 2 ? (
                <g>
                    <rect
                        x={ripe ? 26 : 28}
                        y={ripe ? 21 : 24}
                        width={ripe ? 12 : 8}
                        height={ripe ? 21 : 15}
                        rx={ripe ? 6 : 4}
                        fill={ripe ? C.gold : '#8ed167'}
                        stroke={INK}
                        strokeWidth={SW}
                    />
                    {ripe ? (
                        <g fill={C.goldDark} opacity=".8">
                            {[27, 30.5, 34].map((cx) =>
                                [25, 29, 33, 37].map((cy) => <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="1.05" />),
                            )}
                        </g>
                    ) : null}
                    <path
                        d={`M${ripe ? 26 : 28} 28 C${ripe ? 21 : 23} 31 ${ripe ? 21 : 23} 37 ${ripe ? 27 : 29} 40`}
                        fill={C.green}
                        stroke={INK}
                        strokeWidth="1.7"
                        strokeLinejoin="round"
                    />
                    <path
                        d={`M${ripe ? 38 : 36} 28 C${ripe ? 43 : 41} 31 ${ripe ? 43 : 41} 37 ${ripe ? 37 : 35} 40`}
                        fill={C.greenLight}
                        stroke={INK}
                        strokeWidth="1.7"
                        strokeLinejoin="round"
                    />
                </g>
            ) : null}
        </g>
    );
}

function Pumpkin({ stage }: { stage: Stage }) {
    const ripe = stage === 3;
    const small = stage === 2;

    return (
        <g>
            <path
                d="M9 54 C16 49 24 55 30 51"
                fill="none"
                stroke={C.greenDark}
                strokeWidth="2.4"
                strokeLinecap="round"
            />
            <Leaf x={16} y={52} len={stage === 0 ? 14 : 16} rot={-158} fill={C.green} />
            {stage === 0 ? <Leaf x={24} y={52} len={10} rot={-32} fill={C.greenLight} /> : null}
            {stage >= 1 ? <Leaf x={49} y={51} len={stage === 1 ? 14 : 17} rot={-22} fill={C.greenLight} /> : null}
            {stage >= 1 ? <Leaf x={23} y={50} len={stage === 1 ? 12 : 15} rot={-132} fill={C.greenLight} /> : null}
            {stage >= 2 ? (
                <g>
                    <ellipse
                        cx={ripe ? 21 : 25}
                        cy={ripe ? 47 : 50}
                        rx={ripe ? 10 : 6}
                        ry={ripe ? 9.5 : 5.6}
                        fill={ripe ? C.orangeDark : '#7bbf4f'}
                        stroke={INK}
                        strokeWidth={SW}
                    />
                    <ellipse
                        cx={ripe ? 43 : 39}
                        cy={ripe ? 47 : 50}
                        rx={ripe ? 10 : 6}
                        ry={ripe ? 9.5 : 5.6}
                        fill={ripe ? C.orangeDark : '#7bbf4f'}
                        stroke={INK}
                        strokeWidth={SW}
                    />
                    <ellipse
                        cx={32}
                        cy={ripe ? 46 : 49.5}
                        rx={ripe ? 12.5 : 7.5}
                        ry={ripe ? 10.5 : 6.2}
                        fill={ripe ? C.orange : '#8ed167'}
                        stroke={INK}
                        strokeWidth={SW}
                    />
                    {ripe ? (
                        <g stroke={C.orangeDark} strokeWidth="1.5" fill="none" strokeLinecap="round">
                            <path d="M25 36.5 C22.5 42 22.5 50 25 55.5" />
                            <path d="M39 36.5 C41.5 42 41.5 50 39 55.5" />
                        </g>
                    ) : null}
                    <path
                        d={`M32 ${ripe ? 35.6 : 43.3} C31 ${ripe ? 31 : 40} 35 ${ripe ? 30.5 : 39.5} 34.5 ${ripe ? 26.5 : 37.5}`}
                        fill="none"
                        stroke={C.greenDeep}
                        strokeWidth="3.4"
                        strokeLinecap="round"
                    />
                    {ripe ? (
                        <path
                            d="M34.5 26.5 C37.5 24 40 26.5 38.5 29.5"
                            fill="none"
                            stroke={C.greenDeep}
                            strokeWidth="2.6"
                            strokeLinecap="round"
                        />
                    ) : null}
                    {small ? null : null}
                </g>
            ) : null}
        </g>
    );
}

const ART: Record<CropId, (props: { stage: Stage }) => ReactElement> = {
    wheat: Wheat,
    carrot: Carrot,
    tomato: Tomato,
    strawberry: Strawberry,
    corn: Corn,
    pumpkin: Pumpkin,
};

/** A crop at one of its four growth stages, standing on the soil. */
export function CropArt({ id, stage, className }: { id: CropId; stage: Stage; className?: string }) {
    const Art = ART[id];
    const scale = STAGE_SCALE[stage];
    return (
        <svg viewBox="0 0 64 64" className={`art ${className || ''}`} aria-hidden="true" focusable="false">
            <ellipse cx="32" cy="58" rx={12 + scale * 7} ry="2.6" fill={INK} opacity=".13" />
            <g transform={`translate(32 58) scale(${scale}) translate(-32 -58)`}>
                <Art stage={stage} />
            </g>
        </svg>
    );
}

/** Which of the four stages a growth ratio falls in. */
export function stageFor(progress: number, ready: boolean): Stage {
    if (ready) return 3;
    if (progress < 0.34) return 0;
    if (progress < 0.68) return 1;
    return 2;
}
