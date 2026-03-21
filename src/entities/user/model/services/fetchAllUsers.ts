import { createAsyncThunk } from "@reduxjs/toolkit";
import { User } from "../types";
import { $api } from "@/shared/api/api";
import { RootState } from "@/app/providers/store";

interface FetchUsersProps{
  replace?: boolean;
}

export const fetchAllUsers = createAsyncThunk<
  User[],
  FetchUsersProps,
  { state: RootState, rejectValue: string }
>( 'user/fetchAllUsers', async (_props, thunkApi) => {
const {getState, rejectWithValue} = thunkApi;
const limit = getState().user.limit || 20;
const page = getState().user.page || 1;
const search = getState().user.search || '';


  try {
    // Стучимся в https://sckillswapserver.onrender.com/users
    const response = await $api.get<User[]>("/users", {
      params: {
        _limit: limit,
        _page: page,
        q: search,
      },
    });

if (!response.data) {
                throw new Error();
            }

            return response.data;
        } catch (e) {
            console.log(e);
            return rejectWithValue("Ошибка при загрузке пользователей");
        }
    }
);
