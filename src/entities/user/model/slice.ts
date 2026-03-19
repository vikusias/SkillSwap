import { createSlice, PayloadAction } from "@reduxjs/toolkit";

import { fetchAllUsers } from "./services/fetchAllUsers"; // Импортируем санку
import { User, UserSchema } from "./types";

const initialState: UserSchema = {
  isLoading: false,
  _inited: false,

  usersList: [],
};

export const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setAuthData: (state, action: PayloadAction<User>) => {
      state.authData = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAllUsers.pending, (state) => {
        state.isLoading = true;
        state.error = undefined;
      })
      .addCase(fetchAllUsers.fulfilled, (state, action) => {
        state.isLoading = false;
        // Для теста просто возьмем первого юзера из списка как "авторизованного"
        state.authData = action.payload[0];
      })
      .addCase(fetchAllUsers.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      });
  },
});

export const { actions: userActions, reducer: userReducer } = userSlice;
