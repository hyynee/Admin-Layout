import { useEffect } from 'react';
import { Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import { ScrollToTop } from "./components/common/ScrollToTop";
import AppLayout from "./layout/AppLayout";
import Login from './pages/AuthPage/Login';
import Register from './pages/AuthPage/Register';
import DashBoard from './pages/DashBoard';
import Home from "./pages/Dashboard/Home";
import AdminPrivateRoute from './routes/AdminPrivateRoute';
import UserTemplate from './template/UserTemplate';
import { setGlobalNavigate } from './utils/config';
import { useAppNavigate } from './utils/history';

function AppContent() {
  const navigate = useAppNavigate();
  useEffect(() => {
    setGlobalNavigate(navigate);
  }, [navigate]);

  return (
    <>
      <ScrollToTop />
      <Routes>
        {/* User layout */}
        <Route element={<UserTemplate />}>
          <Route index element={<DashBoard />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Route>

        {/* Admin layout */}
        <Route path="admin" element={<AdminPrivateRoute />}>
          <Route element={<AppLayout />}>
            <Route index element={<Home />} />
          </Route>
        </Route>
        {/* Fallback route */}
        <Route path="*" element={<DashBoard />} />
      </Routes>

    </>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;