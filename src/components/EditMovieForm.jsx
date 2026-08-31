import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';

export default function EditMovieForm({ id }) {

    const navigate = useNavigate();

    const [title, setTitle] = useState("");
    const [director, setDirector] = useState("");
    const [year, setYear] = useState("");
    const [genre, setGenre] = useState("");
    const [description, setDescription] = useState("");

    const [isLoading, setIsLoading] = useState(false);
    const [isSaving, setIsSaving] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        const loadMovie = async () => {
            setIsLoading(true);
            try {
                const res = await api.get(`/movies/getMovie/${id}`);
                const movie = res.data.movie;
                setTitle(movie.title);
                setDirector(movie.director);
                setYear(movie.year);
                setGenre(movie.genre);
                setDescription(movie.description || "");
            } catch (err) {
                setError(err.response?.data?.message || "Failed to load movie");
            } finally {
                setIsLoading(false);
            }
        };
        loadMovie();
    }, [id]);

    const updateMovie = async (e) => {
        e.preventDefault();

        try {
            setIsSaving(true);
            setError("");

            await api.put(`/movies/updateMovie/${id}`, {
                title,
                director,
                year: Number(year),
                genre,
                description
            });

            navigate(`/movies/${id}`);

        } catch (err) {
            setError(err.response?.data?.message || "Failed to update movie");
        } finally {
            setIsSaving(false);
        }
    }

    if (isLoading) {
        return (
            <div className="text-center my-5 py-5">
                <div className="spinner-border text-warning" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
            </div>
        );
    }

    return (
        <form className="mb-3 d-flex flex-column gap-2" onSubmit={updateMovie}>
            <label>
                <span>Title:</span>
                <input
                    className="form-control"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />
            </label>
            <label>
                <span>Director:</span>
                <input
                    className="form-control"
                    required
                    value={director}
                    onChange={(e) => setDirector(e.target.value)}
                />
            </label>
            <label>
                <span>Year:</span>
                <input
                    className="form-control"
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
                    required
                    value={genre}
                    onChange={(e) => setGenre(e.target.value)}
                />
            </label>
            <label>
                <span>Description:</span>
                <textarea
                    className="form-control"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                ></textarea>
            </label>

            <button className="btn btn-marquee" disabled={isSaving}>
                {isSaving ? "Saving..." : "Save changes"}
            </button>

            {error && <p className="text-danger mb-0">{error}</p>}
        </form>
    )
}
