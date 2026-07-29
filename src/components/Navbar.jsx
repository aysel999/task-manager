import { NavLink } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
    return (
        <nav>

            <NavLink to="/">
                Home
            </NavLink>

            <NavLink to="/tasks">
                Tasks
            </NavLink>

            <NavLink to="/about">
                About
            </NavLink>

            <NavLink to="/quotes">
                Quotes
            </NavLink>

        </nav>
    );
}

export default Navbar;