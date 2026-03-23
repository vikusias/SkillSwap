import { createSlice, PayloadAction } from "@reduxjs/toolkit";

import { fetchAllUsers } from "./services/fetchAllUsers";
import { User, UserSchema } from "./types";

const initialState: UserSchema = {
  isLoading: false,
  _inited: false,
  isAuthChecked: false,
  usersList: [],
  page: 1,
  limit: 10,
  hasMore: true,
  search: "",
};

export const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setAuthData: (state, action: PayloadAction<User>) => {
      state.authData = action.payload;
      state.isLoading = false;
      state.isAuthChecked = true;
    },
    logout: (state) => {
      state.authData = undefined;
      state.isLoading = false;
      state.isAuthChecked = true;
    },
    /** Смена страницы пагинации (для подгрузки следующей порции). */
    setPage: (state, action: PayloadAction<number>) => {
      state.page = action.payload;
    },
    /** Поисковая строка; при новом запросе снова начинаем с 1-й страницы. */
    setSearch: (state, action: PayloadAction<string>) => {
      state.search = action.payload;
      state.page = 1;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAllUsers.pending, (state, action) => {
        state.isLoading = true;
        // При полной замене списка очищаем, чтобы не мигали старые карточки.
        if (action.meta.arg.replace) {
          state.usersList = [];
        }
      })
      .addCase(fetchAllUsers.fulfilled, (state, action) => {
        state.isLoading = false;
        state._inited = true;
        state.hasMore = action.payload.length >= state.limit;

        if (action.meta.arg.replace) {
          state.usersList = action.payload;
        } else {
          const currentUsers = state.usersList || [];
          state.usersList = [...currentUsers, ...action.payload];
        }
      })
      .addCase(fetchAllUsers.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      });
  },
});

export const { actions: userActions, reducer: userReducer } = userSlice;
