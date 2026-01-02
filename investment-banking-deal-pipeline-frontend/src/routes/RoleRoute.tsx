import { Navigate, Outlet } from 'react-router-dom';
import { getRole } from './auth';

type Props = {
  allowedRoles: string[];
};

const RoleRoute = ({ allowedRoles }: Props) => {
  const role = getRole();

  if (!role || !allowedRoles.includes(role)) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
};

export default RoleRoute;
