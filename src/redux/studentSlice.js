import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  feesDue: 500,
  feesDueDate: "10 Feb 2026",
  attendance: 85,
  attendanceStatus: "Good Standing",
  nextLecture: {
    subject: "Maths",
    time: "10:00 AM - 11:00 AM",
    location: "Room 203",
  },
};

const studentSlice = createSlice({
  name: "student",
  initialState,
  reducers: {},
});

// ✅ default export (important)
export default studentSlice.reducer;
