import { sessionStorageUtils } from '@/utils/config';
import { Navigate, Outlet } from 'react-router-dom';

const AdminPrivateRoute = () => {
    const activeSession = sessionStorageUtils.getActiveSession();
    if (!activeSession || activeSession.role_id !== '1') {
        return <Navigate to="/login" />;
    }
    return <Outlet />;
};

export default AdminPrivateRoute;
