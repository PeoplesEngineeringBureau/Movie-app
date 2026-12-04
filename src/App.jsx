import { useState } from "react";
import MovieCard from "./Components/MovieCard/MovieCard";
import AddMovieForm from "./Components/AddMovieForm/AddMovieForm";
import "./App.css";

const initialMovies = [
    { id: 1, title: "Inception", releaseDate: "2010" },
    { id: 2, title: "Interstellar", releaseDate: "2014" },
    { id: 3, title: "Dunkirk", releaseDate: "2017" },
    { id: 4, title: "The Dark Knight", releaseDate: "2008" },
    { id: 5, title: "Oppenheimer", releaseDate: "2023" },
    { id: 6, title: "The Prestige", releaseDate: "2006" },
    { id: 7, title: "Memento", releaseDate: "2000" },
    { id: 8, title: "Tenet", releaseDate: "2020" },
    { id: 9, title: "The Matrix", releaseDate: "1999" },
    { id: 10, title: "Fight Club", releaseDate: "1999" },
    { id: 11, title: "Pulp Fiction", releaseDate: "1994" },
    { id: 12, title: "The Shawshank Redemption", releaseDate: "1994" },
    { id: 13, title: "Parasite", releaseDate: "2019" },
    { id: 14, title: "Whiplash", releaseDate: "2014" },
    { id: 15, title: "Blade Runner 2049", releaseDate: "2017" },
    { id: 16, title: "Dune", releaseDate: "2021" },
    { id: 17, title: "Mad Max: Fury Road", releaseDate: "2015" },
    { id: 18, title: "Gladiator", releaseDate: "2000" },
    { id: 19, title: "Spirited Away", releaseDate: "2001" },
    { id: 20, title: "The Godfather", releaseDate: "1972" },
    { id: 21, title: "The Lord of the Rings: The Fellowship of the Ring", releaseDate: "2001" },
    { id: 22, title: "Goodfellas", releaseDate: "1990" },
    { id: 23, title: "The Silence of the Lambs", releaseDate: "1991" },
    { id: 24, title: "Forrest Gump", releaseDate: "1994" },
    { id: 25, title: "Schindler's List", releaseDate: "1993" },
    { id: 26, title: "Saving Private Ryan", releaseDate: "1998" },
    { id: 27, title: "The Departed", releaseDate: "2006" },
    { id: 28, title: "No Country for Old Men", releaseDate: "2007" },
    { id: 29, title: "There Will Be Blood", releaseDate: "2007" },
    { id: 30, title: "The Social Network", releaseDate: "2010" },
    { id: 31, title: "Gone Girl", releaseDate: "2014" },
    { id: 32, title: "Arrival", releaseDate: "2016" },
    { id: 33, title: "Get Out", releaseDate: "2017" },
    { id: 34, title: "Joker", releaseDate: "2019" },
    { id: 35, title: "Everything Everywhere All at Once", releaseDate: "2022" },
    { id: 36, title: "Spider-Man: Into the Spider-Verse", releaseDate: "2018" },
    { id: 37, title: "Back to the Future", releaseDate: "1985" },
    { id: 38, title: "Alien", releaseDate: "1979" },
    { id: 39, title: "Jaws", releaseDate: "1975" },
    { id: 40, title: "Star Wars", releaseDate: "1977" },
    { id: 41, title: "Jurassic Park", releaseDate: "1993" },
    { id: 42, title: "Titanic", releaseDate: "1997" },
    { id: 43, title: "The Lion King", releaseDate: "1994" },
    { id: 44, title: "Toy Story", releaseDate: "1995" },
    { id: 45, title: "WALL-E", releaseDate: "2008" },
    { id: 46, title: "Up", releaseDate: "2009" },
    { id: 47, title: "Your Name", releaseDate: "2016" },
    { id: 48, title: "Drive", releaseDate: "2011" },
    { id: 49, title: "Prisoners", releaseDate: "2013" },
    { id: 50, title: "La La Land", releaseDate: "2016" },
];

function App() {
    const [movies, setMovies] = useState(initialMovies);

    function addMovie(movie) {
        setMovies(prev => [{ id: Date.now(), ...movie }, ...prev]);
    }

    function handleDelete(id) {
        setMovies(prev => prev.filter(movie => movie.id !== id));
    }

    return (
        <main>
            <header className="hero">
                <h1>My <span>Watchlist</span></h1>
                <p>{movies.length} films · posters pulled from Wikipedia</p>
            </header>

            <AddMovieForm onAdd={addMovie} />

            {movies.length > 0 ? (
                <section className="grid">
                    {movies.map(movie => (
                        <MovieCard key={movie.id} movie={movie} onDelete={handleDelete} />
                    ))}
                </section>
            ) : (
                <p className="empty">Your watchlist is empty. Add a movie above 🍿</p>
            )}
        </main>
    );
}

export default App;