import { createBrowserRouter, RouterProvider } from "react-router-dom";

import { routes } from "./config";
import { ProtectedRoute } from "./ProtectedRoute";

const router = createBrowserRouter(
  routes.map((route) => {
    let element = route.element;

    if (route.isPrivate || route.redirectIfAuth) {
      element = (
        <ProtectedRoute onlyUnAuth={route.redirectIfAuth}>
          {route.element}
        </ProtectedRoute>
      );
    }

    return {
      path: route.path,
      element,
    };
  }),
);

export const AppRouter = () => <RouterProvider router={router} />;
