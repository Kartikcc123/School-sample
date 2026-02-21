import { Outlet } from 'react-router-dom';

const AuthLayout = () => {
  return (
    <div className="min-h-screen bg-navy flex items-center justify-center">
      <Outlet />
    </div>
  );
};

export default AuthLayout;