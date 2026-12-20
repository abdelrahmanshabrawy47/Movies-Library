import { NavLink } from "react-router-dom";
import '../styles/Navbar.css'


function Navbar() {
    return (
        <nav className="navbar">
            <h2 className="logo">MovieApp</h2>

            <ul className="nav-links">
                <li>
                    <NavLink to="/" end>
                        Home
                    </NavLink>
                </li>

                <li>
                    <NavLink to="/movies">
                        Movies
                    </NavLink>
                </li>

                <li>
                    <NavLink to="/about">
                        About
                    </NavLink>
                </li>

                <li>
                    <NavLink to="/users" end>
                        Users
                    </NavLink>
                </li>

                <li>
                    <NavLink to="/login">
                        Login
                    </NavLink>
                </li>

                <li>
                    <NavLink to="/products">
                        Products
                    </NavLink>
                </li>
                
            </ul>
        </nav>
    );
}

export default Navbar;
