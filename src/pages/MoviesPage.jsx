import { useEffect,useState } from "react";
import Card from "../components/Card";
import Movies from "../data/Movies";
import "../styles/MoviesPage.css";

function MoviesPage() {
    const [search, setSearch] = useState("");

    const filteredMovies = Movies.filter((item) =>
        item.title.toLowerCase().includes(search.trim().toLowerCase())
    );

    useEffect(()=>{
        document.title = search === "" ? "Movies" : `Searching For ${search}`
    },[search])

    return (
        <section className="movies-page">
            <div className="movies-header">
                <h1>Explore Movies</h1>
                <p>Discover your favorite movies and explore new adventures.</p>

                <input
                    type="text"
                    className="search-input"
                    placeholder="Search movies by title..."
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                />
            </div>

            {filteredMovies.length === 0 ? (
                <p className="no-results">No movies match {search}</p>
            ) : (
                <div className="movies">
                    {filteredMovies.map((item) => (
                        <Card key={item.id} {...item} />
                    ))}
                </div>
            )}
        </section>
    );
}

export default MoviesPage;