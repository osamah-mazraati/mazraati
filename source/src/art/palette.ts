/**
 * One palette for the whole game. Every illustration draws from these colours
 * so the set reads as one world: warm brown outlines, sunlit greens, and a
 * single gold for anything that is worth coins.
 */
export const INK = '#4a3527';

export const C = {
    ink: INK,

    soil: '#8a5a3b',
    soilDark: '#6d4529',
    soilLight: '#a9714b',

    green: '#6fbe4b',
    greenDark: '#4c9a34',
    greenLight: '#a3db7f',
    greenDeep: '#3c7d2a',

    gold: '#f6c445',
    goldDark: '#d19a1c',
    goldLight: '#ffe28a',

    wood: '#b5793f',
    woodDark: '#8a5628',
    woodLight: '#d29b5f',

    cream: '#fbeccc',
    creamDark: '#e8d3a6',

    red: '#e0574a',
    redDark: '#b93f34',
    redLight: '#f4857a',

    orange: '#f08a3c',
    orangeDark: '#cc6a22',

    blue: '#59b8e2',
    blueDark: '#3b95c0',
    blueLight: '#a8e0f5',

    stone: '#c9c3bb',
    stoneDark: '#a39c93',

    white: '#ffffff',
};

/** Shared stroke settings for illustrations drawn at a 64-unit scale. */
export const S = {
    stroke: INK,
    strokeWidth: 2,
    strokeLinejoin: 'round' as const,
    strokeLinecap: 'round' as const,
};

/** A soft contact shadow under a standing object. */
export const shadow = {
    fill: INK,
    opacity: 0.13,
};
