import { useEffect , useState } from "react";
import Card from "../components/Card";
import "../styles/MoviesPage.css";

function MoviesPage() {
    const [search, setSearch] = useState("");
    const [ isLoading , setIsLoading ] = useState(true);
    const [ error , setError] = useState("")
    const [ Movies , setMovies ] = useState([])

    useEffect(()=>{

        fetch("http://api.testingapis.com/api/Movies")
            .then(res => {
                // console.log(res);
                if (!res.ok) {
                    throw new Error("fielding  loading movies")
                }
                return res.json();
            })
            .then(data => setMovies(data))
            .catch ((err) => setError(err.message))
            .finally(() => setIsLoading(false))


    },[])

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

            {
                isLoading && <p className="loading-text">Movies in loading ...</p>
            }

            {
                error && <p>You have problem</p>
            }

            {
                !isLoading && !error && Movies.length === 0 && <p>no movies</p>
            }

            {!isLoading && !error && Movies.length > 0 && (
                filteredMovies.length === 0 ? (
                    <p className="no-results">
                        No movies match {search}
                    </p>
                ) : (
                    <div className="movies">
                        {filteredMovies.map((item) => (
                            <Card key={item.id} {...item} />
                        ))}
                    </div>
                )
            )}

        </section>
    );
}

export default MoviesPage;