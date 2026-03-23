import { userActions } from "@entities/user";
import { useAppDispatch } from "@shared/model";
import { useEffect } from "react";

import { AppRouter } from "./router";

export const App = () => {
  const dispatch = useAppDispatch();

  useEffect(() => {
    try {
      const token = localStorage.getItem("token");

      if (!token) {
        dispatch(userActions.logout());
        return;
      }

      dispatch(
        userActions.setAuthData({
          id: "1",
          email: "test@test.com",
          firstName: "Diana",
          avatar: "",
          city: "Moscow",
          age: 24,
          likes: 0,
          learningSkills: [],
          offeringSkills: [],
        }),
      );
    } catch {
      dispatch(userActions.logout());
    }
  }, [dispatch]);

  return <AppRouter />;
};
