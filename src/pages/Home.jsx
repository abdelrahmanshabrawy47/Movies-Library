
import { Link } from "react-router-dom";
import Card from "../components/Card";
import Movies from "../data/Movies";
import "../Styles/Home.css";

function Home() {
    const featuredMovies = Movies.slice(0, 4);

    return (
        <main className="home">

            {/* Hero Section */}
            <section className="hero">
                <div className="hero-content">
                    <span className="hero-subtitle">WELCOME TO MOVIELIBRARY</span>

                    <h1>
                        Discover Your Next
                        <span> Favorite Movie</span>
                    </h1>

                    <p>
                        Explore thousands of movies, discover amazing stories,
                        and enjoy the best cinematic experience.
                    </p>

                    <Link to="/movies" className="hero-btn">
                        Explore Movies
                    </Link>
                </div>
            </section>

            {/* Featured Movies */}
            <section className="featured">
                <div className="section-header">
                    <div>
                        <span className="section-subtitle">OUR COLLECTION</span>
                        <h2>Featured Movies</h2>
                    </div>

                    <Link to="/movies" className="view-all">
                        View All Movies →
                    </Link>
                </div>

                <div className="featured-movies">
                    {featuredMovies.map((item) => (
                        <Card key={item.id} {...item} />
                    ))}
                </div>
            </section>

        </main>
    );
}

export default Home;
