import { configureStore } from "@reduxjs/toolkit";
import recordsReducer from "./recordsSlice";
import changesReducer from "./changesSlice";
import snapshotsReducer from "./snapshotsSlice";
import auditLogReducer from "./auditLogSlice";

export const store = configureStore({
  reducer: {
    records: recordsReducer,
    changes: changesReducer,
    snapshots: snapshotsReducer,
    auditLog: auditLogReducer,
  },
});