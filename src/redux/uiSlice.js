import { createSlice } from "@reduxjs/toolkit";

const uiSlice = createSlice({
  name: "ui",
  initialState: {
    activeSection: "dashboard", // dashboard | help
  },
  reducers: {
    setSection: (state, action) => {
      state.activeSection = action.payload;
    },
  },
});

export const { setSection } = uiSlice.actions;
export default uiSlice.reducer;
