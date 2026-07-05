import { configureStore } from "@reduxjs/toolkit";
import recordsReducer from "./recordsSlice";
import changesReducer from "./changesSlice";
import snapshotsReducer from "./snapshotsSlice";
import auditLogReducer from "./auditLogSlice";
import settingsReducer from "./settingsSlice";

const STORAGE_KEY = "rollbackhq-state";

// Load saved state from Local Storage (or undefined on first visit)
const loadState = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === null) return undefined;
    return JSON.parse(saved);
  } catch (error) {
    console.error("Could not load saved state:", error);
    return undefined;
  }
};

export const store = configureStore({
  reducer: {
    records: recordsReducer,
    changes: changesReducer,
    snapshots: snapshotsReducer,
    auditLog: auditLogReducer,
    settings: settingsReducer,
  },
  // If a save exists, start from it instead of the mock data
  preloadedState: loadState(),
});

// After every dispatch, save the whole state
store.subscribe(() => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(store.getState()));
  } catch (error) {
    console.error("Could not save state:", error);
  }
});