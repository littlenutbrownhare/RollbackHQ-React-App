import { createSlice } from "@reduxjs/toolkit";

const settingsSlice = createSlice({
  name: "settings",
  initialState: {
    thresholdPercent: 500,
  },
  reducers: {
    setThreshold: (state, action) => {
      state.thresholdPercent = action.payload;
    },
  },
});

export const { setThreshold } = settingsSlice.actions;
export default settingsSlice.reducer;