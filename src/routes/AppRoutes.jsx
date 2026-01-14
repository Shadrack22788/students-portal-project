import { Route, Routes } from "react-router-dom";
import Login from "../pages/Login";
import Dashboard from "../pages/Dashboard";
import Register from "../pages/Register";
import MainLayout from "../layout/MainLayout";

function AppRoutes () {
    return (
        <Routes>
            <Route element={<MainLayout />}> </Route>
            <Route path="/" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/dashboard" element={<Dashboard />} />
        </Routes>
    );
}
export default AppRoutes;