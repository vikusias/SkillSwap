import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { AppRouter } from './router';
import { setAuthData, logout } from '@shared/store/slices/profileSlice';

import "./styles/index.css";

export const App = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    const initAuth = async () => {
      try {
        const token = localStorage.getItem('token');

        if (!token) {
          dispatch(logout());
          return;
        }

        const user = {
          userid: '1',
          name: 'Diana',
          email: 'test@test.com',
        };

        dispatch(setAuthData(user));
      } catch (e) {
        dispatch(logout());
      }
    };

    initAuth();
  }, [dispatch]);

  return <AppRouter />;
};
