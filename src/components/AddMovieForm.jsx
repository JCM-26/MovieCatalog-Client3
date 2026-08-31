import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';

export default function AddMovieForm() {

    const navigate = useNavigate();

    const [title, setTitle] = useState("");
    const [director, setDirector] = useState("");
    const [year, setYear] = useState("");
    const [genre, setGenre] = useState("");
    const [description, setDescription] = useState("");

    const [isFormValid, setIsFormValid] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        if (title !== "" && director !== "" && year !== "" && genre !== "") {
            setIsFormValid(true);
        } else {
            setIsFormValid(false);
        }
    }, [title, director, year, genre, description]);

    const addMovie = async (e) => {
        e.preventDefault();

        try {
            setIsLoading(true);
            setError("");

            const res = await api.post('/movies/addMovie', {
                title,
                director,
                year: Number(year),
                genre,
                description
            });

            navigate(`/movies/${res.data.movie._id}`);

        } catch (err) {
            setError(err.response?.data?.message || "Failed to add movie");
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <form className="mb-3 d-flex flex-column gap-2" onSubmit={addMovie}>
            <label>
                <span>Title:</span>
                <input
                    className="form-control"
                    placeholder="Enter movie title..."
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />
            </label>
            <label>
                <span>Director:</span>
                <input
                    className="form-control"
                    placeholder="Enter director..."
                    required
                    value={director}
                    onChange={(e) => setDirector(e.target.value)}
                />
            </label>
            <label>
                <span>Year:</span>
                <input
                    className="form-control"
                    placeholder="Enter release year..."
                    type="number"
                    required
                    value={year}
                    onChange={(e) => setYear(e.target.value)}
                />
            </label>
            <label>
                <span>Genre:</span>
                <input
                    className="form-control"
                    placeholder="Enter genre..."
                    required
                    value={genre}
                    onChange={(e) => setGenre(e.target.value)}
                />
            </label>
            <label>
                <span>Description:</span>
                <textarea
                    className="form-control"
                    placeholder="Enter description..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                ></textarea>
            </label>

            <button className="btn btn-marquee" disabled={isLoading || !isFormValid}>
                {isLoading ? "Saving..." : "Save"}
            </button>

            {error && <p className="text-danger mb-0">{error}</p>}
        </form>
    )
}
