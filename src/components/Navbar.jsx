import { Link } from "react-router-dom";

function Navbar () {
    return (
        <nav className="p-5 bg-gray-900 text-white flex gap-6 ">
            <Link to="/login" className="hover:text-blue-400">Login</Link> {""}
            <Link to="/register" className="hover:text-blue-400">Register</Link> {""}
            <Link to="/dashboard" className="hover:text-blue-400">Dashboard</Link> {""}
        </nav>
    )
}
export default Navbar;