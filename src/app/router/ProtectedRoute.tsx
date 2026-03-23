import { Navigate, useLocation } from 'react-router-dom';
import { useSelector } from '../../shared/store/store';
import { Loader } from '../../shared/ui/loader/Loader';

type ProtectedRouteProps = {
  children: React.ReactElement;
  onlyUnAuth?: boolean;
};

export const ProtectedRoute = ({ children, onlyUnAuth = false }: ProtectedRouteProps) => {
    const isAuthChecked = useSelector((state) => state.profile.isAuthChecked);
    const isAuthenticated = useSelector((state) => state.profile.isAuthenticated);
    const location = useLocation();

    if (!isAuthChecked) {
        return <Loader />;
    }

    if (onlyUnAuth && isAuthenticated) {
      const from  = location.state?.from || { pathname: '/' };
      return <Navigate replace to={from} />;
    }

    if (!onlyUnAuth && !isAuthenticated) {
      return <Navigate replace to='/login' state={{from: location}}/>
    } 

    return children;
}
