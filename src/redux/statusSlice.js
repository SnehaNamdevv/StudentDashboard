// src/redux/statusSlice.js
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  coursesCompleted: 5,
  totalCourses: 6,
  notes: 12,
  feesDue: 500,
  attendance: 85,
};

const statusSlice = createSlice({
  name: "status",
  initialState,
  reducers: {
    updateStatus: (state, action) => {
      return { ...state, ...action.payload };
    },
  },
});

export const { updateStatus } = statusSlice.actions;
export default statusSlice.reducer;
