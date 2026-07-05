import { createSlice } from "@reduxjs/toolkit";
import { initialSnapshots } from "../data/mockData";

const snapshotsSlice = createSlice({
  name: "snapshots",
  initialState: initialSnapshots,
  reducers: {
    // Capture a "before" photo of a record
    addSnapshot: (state, action) => {
      state.push(action.payload);
    },
  },
});

export const { addSnapshot } = snapshotsSlice.actions;
export default snapshotsSlice.reducer;
