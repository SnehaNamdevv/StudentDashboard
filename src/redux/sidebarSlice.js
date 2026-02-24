import { createSlice } from "@reduxjs/toolkit";

const isMobile = window.innerWidth < 768;

const sidebarSlice = createSlice({
  name: "sidebar",
  initialState: {
    isOpen: !isMobile, 
  },
  reducers: {
    toggleSidebar: (state) => {
      state.isOpen = !state.isOpen;
    },
    closeSidebar: (state) => {
      state.isOpen = false;
    },
    openSidebar: (state) => {
      state.isOpen = true;
    },
  },
});

export const { toggleSidebar, closeSidebar, openSidebar } =
  sidebarSlice.actions;

export default sidebarSlice.reducer;
