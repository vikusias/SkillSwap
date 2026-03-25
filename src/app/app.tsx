import { userActions } from "@entities/user";
import { readSessionAuthUser } from "@shared/lib/session/authSession";
import { useAppDispatch } from "@shared/model";
import { useEffect } from "react";

import { AppRouter } from "./router";

export const App = () => {
  const dispatch = useAppDispatch();

  useEffect(() => {
    const sessionAuthUser = readSessionAuthUser();

    if (sessionAuthUser) {
      dispatch(userActions.setAuthData(sessionAuthUser));
    } else {
      dispatch(userActions.logout());
    }
  }, [dispatch]);

  return <AppRouter />;
};
