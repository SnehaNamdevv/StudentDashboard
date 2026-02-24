import { configureStore } from "@reduxjs/toolkit";
import sidebarReducer from './sidebarSlice'
import userReducer from "./userSlice";
import statusReducer from './statusSlice'
import studentReducer from './studentSlice'
export const store=configureStore({
    reducer:{
        sidebar:sidebarReducer,
        user:userReducer,
        status:statusReducer,
        student: studentReducer,

    }
})