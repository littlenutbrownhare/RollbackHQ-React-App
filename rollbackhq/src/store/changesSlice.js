import { createSlice } from "@reduxjs/toolkit";
import { initialChanges } from "../data/mockData";

const changesSlice = createSlice({
  name: "changes",
  initialState: initialChanges,
  reducers: {
    // A new AI change arrives (we simulate the AI later)
    addChange: (state, action) => {
      state.push(action.payload);
    },
    // Human decision: approve, reject, etc.
    setChangeStatus: (state, action) => {
      const { changeId, status } = action.payload;
      const change = state.find((c) => c.id === changeId);
      if (change) {
        change.status = status;
      }
    },
  },
});

export const { addChange, setChangeStatus } = changesSlice.actions;
export default changesSlice.reducer;