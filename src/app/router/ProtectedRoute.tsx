import { useAppSelector } from "@shared/model";
import { Loader } from "@shared/ui/loader/Loader";
import type { ReactElement } from "react";
import { Navigate, useLocation } from "react-router-dom";

type ProtectedRouteProps = {
  children: ReactElement;
  onlyUnAuth?: boolean;
};

const HOME_ROUTE = "/";
const FALLBACK_AUTH_ROUTE = "/register";

export const ProtectedRoute = ({
  children,
  onlyUnAuth = false,
}: ProtectedRouteProps) => {
  const isAuthChecked = useAppSelector((state) => state.user.isAuthChecked);
  const isAuthenticated = useAppSelector((state) =>
    Boolean(state.user.authData),
  );
  const location = useLocation();

  if (!isAuthChecked) {
    return <Loader />;
  }

  if (onlyUnAuth && isAuthenticated) {
    const from = location.state?.from?.pathname ?? HOME_ROUTE;

    return <Navigate replace to={from} />;
  }

  if (!onlyUnAuth && !isAuthenticated) {
    return (
      <Navigate replace to={FALLBACK_AUTH_ROUTE} state={{ from: location }} />
    );
  }

  return children;
};
