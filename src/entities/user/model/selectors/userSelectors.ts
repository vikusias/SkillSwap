import { RootState } from "@/app/providers/store";

export const getUsersList = (state: RootState) => state.user.usersList;
export const getUsersIsLoading = (state: RootState) => state.user.isLoading;
export const getUsersError = (state: RootState) => state.user.error;
export const getUsersPage = (state: RootState) => state.user.page;
export const getUsersLimit = (state: RootState) => state.user.limit;
export const getUsersHasMore = (state: RootState) => state.user.hasMore;
export const getUsersSearch = (state: RootState) => state.user.search;
export const getUsersInited = (state: RootState) => state.user._inited;
export const getUserAuthData = (state: RootState) => state.user.authData;
