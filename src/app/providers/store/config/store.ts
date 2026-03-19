import { configureStore, combineReducers } from "@reduxjs/toolkit";

import { userReducer } from "@/entities/user";

const rootReducer = combineReducers({
  user: userReducer,
  // Сюда потом добавишь
});

export const store = configureStore({
  reducer: rootReducer,
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
