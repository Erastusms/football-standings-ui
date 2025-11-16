import { writable } from 'svelte/store';

export const leagues = writable([]);
export const selectedLeagues = writable([]);
export const season = writable('2025');
export const teamsPerLeague = writable(5);
export const standings = writable([]);
export const loading = writable(false);