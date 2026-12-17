
import { Link } from "react-router-dom";
import "../styles/NotFoundPage.css";

function NotFound() {
    return (
        <div className="not-found">
            <h1>404</h1>
            <h2>Oops! Page Not Found</h2>

            <p>
                The page you are looking for doesn't exist
                or has been moved.
            </p>

            <Link to="/" className="back-home">
                Back to Home
            </Link>
        </div>
    );
}

export default NotFound;
