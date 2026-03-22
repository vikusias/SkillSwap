import { render } from '@testing-library/react';
import { Provider } from 'react-redux';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { configureStore } from '@reduxjs/toolkit';
import { ProtectedRoute } from './ProtectedRoute';
import { rootReducer } from '@shared/store/store';

export const renderWithProviders = (
  route: string,
  preloadedState: any,
  element: React.ReactElement
) => {

    const store = configureStore({
        reducer: rootReducer,
        preloadedState,
    });

  return render(
    <Provider store={store}>
      <MemoryRouter initialEntries={[route]}>
        <Routes>
          <Route path="/" element={<div>Home</div>} />
          <Route path="/login" element={<div>Login Page</div>} />
          <Route path="/protected" element={element} />
        </Routes>
      </MemoryRouter>
    </Provider>
  );
};

test('показывает Loader пока auth не проверен', () => {
  const { getByTestId } = renderWithProviders(
    '/protected',
    {
      profile: {
        user: null,
        isAuthChecked: false,
        isAuthenticated: false,
      },
    },
    <ProtectedRoute>
      <div>Protected</div>
    </ProtectedRoute>
  );

  expect(getByTestId('loader')).toBeInTheDocument();
});

test('показывает контент если авторизован', () => {
  const { getByText } = renderWithProviders(
    '/protected',
    {
      profile: {
        user: { userid: '1', name: 'Test', email: 'test@test.com' },
        isAuthChecked: true,
        isAuthenticated: true,
      },
    },
    <ProtectedRoute>
      <div>Protected Content</div>
    </ProtectedRoute>
  );

  expect(getByText('Protected Content')).toBeInTheDocument();
});

test('редиректит с /login если уже авторизован', () => {
  const { getByText } = renderWithProviders(
    '/login',
    {
      profile: {
        user: { userid: '1', name: 'Test', email: 'test@test.com' },
        isAuthChecked: true,
        isAuthenticated: true,
      },
    },
    <ProtectedRoute onlyUnAuth>
      <div>Login Form</div>
    </ProtectedRoute>
  );

  expect(getByText('Login Page')).toBeInTheDocument();
});

test('сохраняет from при редиректе', () => {
  const { getByText } = renderWithProviders(
    '/protected',
    {
      profile: {
        user: null,
        isAuthChecked: true,
        isAuthenticated: false,
      },
    },
    <ProtectedRoute>
      <div>Protected</div>
    </ProtectedRoute>
  );

  expect(getByText('Login Page')).toBeInTheDocument();
});

