import { createSlice, PayloadAction } from "@reduxjs/toolkit";

import { fetchAllUsers } from "./services/fetchAllUsers"; // Импортируем санку
import { UserSchema } from "./types";

const initialState: UserSchema = {
  isLoading: false,
  _inited: false,
  usersList: [],
  // Пагинация и фильтры
  page: 1, 
  limit: 10,
  hasMore: true,
  search: "",
};

export const userSlice = createSlice({
  name: "user",
  initialState,
reducers: {
        setPage: (state, action: PayloadAction<number>) => {
            state.page = action.payload;
        },
        setSearch: (state, action: PayloadAction<string>) => {
            state.search = action.payload;
            state.page = 1; // При новом поиске сбрасываем на 1 страницу
        },
    },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAllUsers.pending, (state, action) => {
        state.isLoading = true;
        if (action.meta.arg.replace) {
          state.usersList = [];
        }
      })
      .addCase(fetchAllUsers.fulfilled, (state, action) => {
        state.isLoading = false;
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
