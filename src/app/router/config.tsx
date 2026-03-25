import { CatalogPage } from "@pages/catalog";
import { LoginPage } from "@pages/login";
import { NotFoundPage } from "@pages/not-found/NotFoundPage";
import { OfferPage } from "@pages/offer";
import { ProfilePage } from "@pages/profile";
import { RegistrationPage } from "@pages/registration/RegistrationPage";
import { ServerErrorPage } from "@pages/server-error/ServerErrorPage";
import type { ReactElement } from "react";
import { Navigate } from "react-router-dom";

type RouteConfig = {
  path: string;
  element: ReactElement;
  isPrivate?: boolean;
  redirectIfAuth?: boolean;
};

export const routes: RouteConfig[] = [
  { path: "/",
    element: <CatalogPage /> },
    
  { path: "/login",
    element: <LoginPage /> },
  {
    path: "/register",
    element: <RegistrationPage />,
  },
  {
    path: "/profile",
    element: <ProfilePage />,
    isPrivate: true,
  },
  {
    path: "/offers/:offerId",
    element: <OfferPage />,
  },
  { path: "/500", element: <ServerErrorPage /> },
  { path: "*", element: <NotFoundPage /> },
];
