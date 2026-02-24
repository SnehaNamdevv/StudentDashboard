import { createSlice } from "@reduxjs/toolkit";

const userSlice = createSlice({
  name: "user",
  initialState: {
    name: "Sneha Namdev",
    id: "STU1234",
    course: "B.Tech Computer Science",
    avatar: "https://images.rawpixel.com/image_png_800/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDI0LTA5L3Jhd3BpeGVsX29mZmljZV8zMV9waG90b19vZl95b3VuZ19naXJsX3dpdGhfc3R1ZGVudF9zbWFsbF9iYWdfYV85ZTdhZDUyOS02Zjk1LTQyMTUtOThkNi0yYTllMzRkZTAyZDkucG5n.png",
    messages: 2,
    notifications: 1,
  },
  reducers: {},
});

export default userSlice.reducer;
