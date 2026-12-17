
import { NavLink } from "react-router-dom";
import "../Styles/Footer.css";

function Footer() {
    return (
        <footer className="footer">
            <div className="footer-container">

                {/* Logo & Description */}
                <div className="footer-about">
                    <h2>Movie<span>Library</span></h2>
                    <p>
                        Discover your favorite movies, explore new releases,
                        and enjoy the world of cinema.
                    </p>
                </div>

                {/* Quick Links */}
                <div className="footer-links">
                    <h3>Quick Links</h3>
                    <NavLink to="/">Home</NavLink>
                    <NavLink to="/movies">Movies</NavLink>
                    <NavLink to="/about">About</NavLink>
                    <NavLink to="/login">Login</NavLink>
                </div>

                {/* Contact */}
                <div className="footer-contact">
                    <h3>Contact Us</h3>
                    <p>Email: support@movielibrary.com</p>
                    <p>Location: Egypt</p>
                </div>

            </div>

            <div className="footer-bottom">
                <p>
                    © {new Date().getFullYear()} MovieLibrary.
                    All Rights Reserved.
                </p>
            </div>
        </footer>
    );
}

export default Footer;
