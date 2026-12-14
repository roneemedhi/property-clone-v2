import { DEFAULT_FLOOR } from '../data/floors.js';
import { DEFAULT_ROOM } from '../data/rooms.js';

// Tiny observable store: single source of truth for UI state.
// Components read via getState(), write via setState(), react via subscribe().
export function createStore(initialState = {}) {
  let state = {
    selectedFloor: DEFAULT_FLOOR,
    selectedRoom: DEFAULT_ROOM,
    night: false,
    zoom: 1,
    ...initialState,
  };
  const listeners = new Set();

  return {
    getState: () => state,
    setState(patch) {
      state = { ...state, ...patch };
      listeners.forEach((listener) => listener(state));
    },
    subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
  };
}
