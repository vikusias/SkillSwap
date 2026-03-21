// import { HomePage } from '@pages/home';
// import { LoginPage } from '@pages/auth/login';
import { RegistrationPage } from '@pages/registration/RegistrationPage';
// import { ProfilePage } from '@pages/profile';
// import { OnboardingPage } from '@pages/onboarding';
import { NotFoundPage } from '@pages/not-found/NotFoundPage';
import { ServerErrorPage } from '@pages/server-error/ServerErrorPage';
import { ReactElement } from 'react';

type RouteConfig = {
  path: string;
  element: ReactElement;
  isPrivate?: boolean;
  redirectIfAuth?: boolean;
};

export const routes: RouteConfig[] = [
//   { path: '/', element: <HomePage />, isPrivate: false },
//   { path: '/login', element: <LoginPage />, isPrivate: false, redirectIfAuth: true },
  { path: '/register', element: <RegistrationPage />, isPrivate: false, redirectIfAuth: true },
//   { path: '/onboarding', element: <OnboardingPage />, isPrivate: true },
//   { path: '/profile', element: <ProfilePage />, isPrivate: true },
  { path: '/500', element: <ServerErrorPage />, isPrivate: false },
  { path: '*', element: <NotFoundPage />, isPrivate: false },
];

// остальное в заглушках, страниц ещё нет 