import '../styles/Card.css'
import { NavLink } from 'react-router-dom';

function Card({id , title , genre , year , rating , image , description}) {
    return (
        <div className="movie-card">
            <img
                src={image}
                alt={title}
                className="movie-image"
            />

            <div className="movie-info">
                <h3>{title}</h3>

                <div className="movie-details">
                    <span>{year}</span>
                    <span>{genre}</span>
                    <span>⭐ {rating}</span>
                </div>

                <p>{description}</p>

                <NavLink to={`/movies/${id}`} className="details-btn">
                    View Details
                </NavLink>
            </div>
        </div>
    );
}

export default Card;
