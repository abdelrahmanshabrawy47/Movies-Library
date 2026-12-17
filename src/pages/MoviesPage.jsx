
import Card from "../components/Card";
import Movies from "../data/Movies";
import "../Styles/MoviesPage.css";

function MoviesPage() {

    
    return (
        <section className="movies-page">
            <div className="movies-header">
                <h1>Explore Movies</h1>
                <p>Discover your favorite movies and explore new adventures.</p>
            </div>
        
            <div className="movies">
                {Movies.map((item) => {
                    return <Card key={item.id} {...item} />;
                })}
            </div>
        </section>
    );
}

export default MoviesPage;
