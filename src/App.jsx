import { useEffect, useState } from "react";
import "./App.scss";
import "bootstrap/dist/js/bootstrap.bundle";
import { Alert, ConfigProvider } from "antd";
import { useLocation, useNavigate } from "react-router-dom";
import Routes from "./Routes";
import Header from './components/Header';
import Footer from './components/Footer';
import ScreenLoader from './components/Misc/ScreenLoader';
import { useAuth } from './context/useAuth';

const authNotificationText = {
  'signed-in': 'Signed in successfully.',
  'account-created': 'Account created successfully.',
};

const AppNotifications = () => {
  const [notice, setNotice] = useState(null);
  const location = useLocation();
  const navigate = useNavigate();
  const notification = authNotificationText[location.state?.notification];

  useEffect(() => {
    if (!notification) return;

    setNotice(notification);
    navigate(`${location.pathname}${location.search}${location.hash}`, {
      replace: true,
      state: null,
    });
  }, [location.hash, location.pathname, location.search, navigate, notification]);

  useEffect(() => {
    if (!notice) return undefined;

    const timeoutId = window.setTimeout(() => setNotice(null), 3000);
    return () => window.clearTimeout(timeoutId);
  }, [notice]);

  return notice ? (
    <Alert
      className="app-auth-notice"
      type="success"
      showIcon
      closable
      message={notice}
      onClose={() => setNotice(null)}
    />
  ) : null;
};

const App = () => {
  const { isAppLoading } = useAuth();

  return (
    <>
      <ConfigProvider theme={{ token: { colorPrimary: "#527d67", borderRadius: 9, fontFamily: 'Inter, "Segoe UI", sans-serif' }, components: { Button: { controlOutline: 0, controlOutlineWidth: 0 } } }}>
        <AppNotifications />
        {isAppLoading && <ScreenLoader />}
        <Header />
        <Routes />
        <Footer />
      </ConfigProvider>
    </>
  );
};

export default App;