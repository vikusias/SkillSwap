import { configureStore } from "@reduxjs/toolkit";
import { render } from "@testing-library/react";
import type { ReactElement } from "react";
import { Provider } from "react-redux";
import { MemoryRouter, Route, Routes } from "react-router-dom";

import { ProtectedRoute } from "./ProtectedRoute";

const AUTH_USER = {
  id: "1",
  firstName: "Test",
  email: "test@test.com",
  avatar: "",
  city: "Moscow",
  age: 24,
  likes: 0,
  learningSkills: [],
  offeringSkills: [],
};

const renderWithProviders = (
  route: string,
  preloadedState: unknown,
  element: ReactElement,
  protectedPath = "/protected",
) => {
  const store = configureStore({
    reducer: {
      user: (
        state = {
          authData: undefined,
          isAuthChecked: false,
        },
      ) => state,
    },
    preloadedState,
  });

  return render(
    <Provider store={store}>
      <MemoryRouter initialEntries={[route]}>
        <Routes>
          <Route path="/" element={<div>Home</div>} />
          <Route path="/register" element={<div>Register Page</div>} />
          <Route path={protectedPath} element={element} />
        </Routes>
      </MemoryRouter>
    </Provider>,
  );
};

test("показывает Loader пока auth не проверен", () => {
  const { getByTestId } = renderWithProviders(
    "/protected",
    {
      user: {
        authData: undefined,
        isAuthChecked: false,
      },
    },
    <ProtectedRoute>
      <div>Protected</div>
    </ProtectedRoute>,
  );

  expect(getByTestId("loader")).toBeInTheDocument();
});

test("показывает контент если авторизован", () => {
  const { getByText } = renderWithProviders(
    "/protected",
    {
      user: {
        authData: AUTH_USER,
        isAuthChecked: true,
      },
    },
    <ProtectedRoute>
      <div>Protected Content</div>
    </ProtectedRoute>,
  );

  expect(getByText("Protected Content")).toBeInTheDocument();
});

test("редиректит с onlyUnAuth-маршрута на главную, если пользователь уже авторизован", () => {
  const { getByText } = renderWithProviders(
    "/auth-only",
    {
      user: {
        authData: AUTH_USER,
        isAuthChecked: true,
      },
    },
    <ProtectedRoute onlyUnAuth>
      <div>Login Form</div>
    </ProtectedRoute>,
    "/auth-only",
  );

  expect(getByText("Home")).toBeInTheDocument();
});

test("редиректит неавторизованного пользователя на /register", () => {
  const { getByText } = renderWithProviders(
    "/protected",
    {
      user: {
        authData: undefined,
        isAuthChecked: true,
      },
    },
    <ProtectedRoute>
      <div>Protected</div>
    </ProtectedRoute>,
  );

  expect(getByText("Register Page")).toBeInTheDocument();
});
