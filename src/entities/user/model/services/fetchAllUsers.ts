import { createAsyncThunk } from "@reduxjs/toolkit";

import { User } from "../types";

import { $api } from "@/shared/api/api";

export const fetchAllUsers = createAsyncThunk<
  User[],
  void,
  { rejectValue: string }
>("user/fetchAllUsers", async (_, thunkApi) => {
  try {
    // Стучимся в https://sckillswapserver.onrender.com/users
    const response = await $api.get<User[]>("/users");

    if (!response.data) {
      throw new Error();
    }

    return response.data;
  } catch (e) {
    return thunkApi.rejectWithValue("Ошибка при загрузке пользователей");
  }
});
