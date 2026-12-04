// Vaste waarden van het spel, zodat ze maar op één plek staan

export const TEAM_SIZE = 8;
export const FRONTROW_SIZE = 4;
export const BENCH_SIZE = 5;
export const SHOP_SIZE = 3;

export const STARTING_GOLD = 4;
export const STARTING_WAVE = 1;
export const MAX_WAVE = 20;
export const REROLL_COST = 1;

export const STANDARD_AMOUNT_FACTIONS = 2;
export const MAX_AMOUNT_FACTIONS = 5;

export function emptyTeam() {
    return Array(TEAM_SIZE).fill(null);
}

export function emptyBench() {
    return Array(BENCH_SIZE).fill(null);
}
