import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/useAuth';

const ProtectedRoute = ({ children }) => {
  const { isAuth, isAppLoading } = useAuth();
  const location = useLocation();

  if (isAppLoading) return null;

  return isAuth
    ? children ?? <Outlet />
    : <Navigate to="/auth/login" replace state={{ from: location }} />;
};

export default ProtectedRoute;