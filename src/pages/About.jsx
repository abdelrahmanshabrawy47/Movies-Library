
// import "./About.css";
import '../styles/About.css'

function About() {
    return (
        <section className="about-page">
            <div className="about-hero">
                <span className="about-label">ABOUT US</span>
                <h1>Welcome to <span>MovieLibrary</span></h1>
                <p>
                    Your ultimate destination to discover, explore, and enjoy
                    the world of movies.
                </p>
            </div>

            <div className="about-content">
                <div className="about-text">
                    <h2>Who We Are</h2>
                    <p>
                        MovieLibrary is a movie browsing platform designed for
                        movie lovers. We make it easy to explore movies, discover
                        new favorites, and find useful information about your
                        favorite films.
                    </p>
                    <p>
                        Whether you enjoy action, drama, comedy, or science
                        fiction, MovieLibrary helps you find your next movie.
                    </p>
                </div>

                <div className="about-image">
                    <img
                        src="https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800"
                        alt="Cinema"
                    />
                </div>
            </div>

            <div className="about-features">
                <h2>Why Choose Us?</h2>

                <div className="features-grid">
                    <div className="feature-card">
                        <span>🎬</span>
                        <h3>Discover Movies</h3>
                        <p>Explore a variety of movies from different genres.</p>
                    </div>

                    <div className="feature-card">
                        <span>⭐</span>
                        <h3>Movie Ratings</h3>
                        <p>Check movie ratings and find popular films.</p>
                    </div>

                    <div className="feature-card">
                        <span>🔍</span>
                        <h3>Easy Browsing</h3>
                        <p>Find movie information through a simple interface.</p>
                    </div>
                </div>
            </div>

            <div className="about-footer">
                <h2>Enjoy Your Next Movie!</h2>
                <p>Discover your next favorite movie with MovieLibrary.</p>
            </div>
        </section>
    );
}

export default About;
