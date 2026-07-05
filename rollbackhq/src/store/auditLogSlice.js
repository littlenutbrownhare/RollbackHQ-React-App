import { createSlice } from "@reduxjs/toolkit";
import { initialAuditLog } from "../data/mockData";

const auditLogSlice = createSlice({
  name: "auditLog",
  initialState: initialAuditLog,
  reducers: {
    // Every human decision leaves a trace
    addAuditEntry: (state, action) => {
      state.push(action.payload);
    },
  },
});

export const { addAuditEntry } = auditLogSlice.actions;
export default auditLogSlice.reducer;
