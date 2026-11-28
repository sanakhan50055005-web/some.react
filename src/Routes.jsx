import { useEffect, useState } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import Frontend from '../Frontend'
import Auth from './pages/Auth'
import Dashboard from './pages/Dashboard'
import EditTodo from './pages/Dashboard/Home/EditTodo'
import ProtectedRoute from './components/Misc/ProtectedRoute'
import { useAuth } from './context/useAuth'

const AuthRoute = () => {
  const { isAuth, isAppLoading } = useAuth();
  const [wasAuthenticatedOnEntry, setWasAuthenticatedOnEntry] = useState(null);

  useEffect(() => {
    if (isAppLoading || wasAuthenticatedOnEntry !== null) return;
    setWasAuthenticatedOnEntry(isAuth);
  }, [isAppLoading, isAuth, wasAuthenticatedOnEntry]);

  return wasAuthenticatedOnEntry && isAuth
    ? <Navigate to="/dashboard" replace />
    : <Auth />;
};

const Index = () => {
  return (
    <Routes>
      <Route path="/auth/*" element={<AuthRoute />} />
      <Route
        path="/dashboard/todos/edit/:id"
        element={<ProtectedRoute><EditTodo /></ProtectedRoute>}
      />
      <Route path="/dashboard/*" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
      <Route path="/*" element={<Frontend />} />
    </Routes>
  )
}

export default Index