import { Navigate, Outlet } from "react-router";
import { useSelector } from "react-redux";

export default function ProtectedRoute() {
    const user = useSelector((state) => state.auth.user);
    return user ? <Outlet/> : <Navigate to="/login" replace/>;
}