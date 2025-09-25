import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./slice/auth";
import toolsReducer from "./slice/tools";

export const Store = () =>
  configureStore({
    reducer: {
      tools: toolsReducer,
      auth: authReducer,
    },
    devTools: true,
  });
