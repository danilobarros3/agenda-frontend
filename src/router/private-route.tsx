import { Navigate, Outlet } from "react-router";
import { useAuth } from "@/context/auth-context";

export function PrivateRoute() {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="pt-20 pb-20 sm:pt-16 sm:pb-16">
      <Outlet />
    </div>
  );
}
