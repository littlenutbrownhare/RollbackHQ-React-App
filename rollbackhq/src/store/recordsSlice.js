import { createSlice } from "@reduxjs/toolkit";
import { initialRecords } from "../data/mockData";

const recordsSlice = createSlice({
  name: "records",
  initialState: initialRecords,
  reducers: {
    // Update a record's value (used by Approve and Rollback)
    updateRecordValue: (state, action) => {
      const { recordId, newValue } = action.payload;
      const record = state.find((r) => r.id === recordId);
      if (record) {
        record.value = newValue;
      }
    },
  },
});

export const { updateRecordValue } = recordsSlice.actions;
export default recordsSlice.reducer;