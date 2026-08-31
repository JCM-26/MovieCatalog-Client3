import { useContext, useEffect, useState } from "react";
import { NavLink, useNavigate, useParams } from "react-router-dom";
import UserContext from "../context/UserContext";
import api from "../api";
import CommentSection from "../components/CommentSection";

export default function MovieDetail() {

    const user = useContext(UserContext);
    const navigate = useNavigate();
    const { id } = useParams();

    const [movie, setMovie] = useState(null);
    const [comments, setComments] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");

    const load = async () => {
        setIsLoading(true);
        setError("");
        try {
            const [movieRes, commentsRes] = await Promise.all([
                api.get(`/movies/getMovie/${id}`),
                api.get(`/comments/getComments/${id}`),
            ]);
            setMovie(movieRes.data.movie);
            setComments(commentsRes.data.comments);
        } catch (err) {
            setError(err.response?.data?.message || "Failed to load movie");
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        if (!user.token) {
            navigate("/login");
        } else {
            load();
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [id]);

    const deleteMovie = async () => {
        if (!window.confirm("Delete this movie? This cannot be undone.")) return;
        try {
            await api.delete(`/movies/deleteMovie/${id}`);
            navigate("/");
        } catch (err) {
            setError(err.response?.data?.message || "Failed to delete movie");
        }
    };

    return (
        <div id="movie-detail" className="container py-5" style={{ maxWidth: "700px" }}>
            <NavLink to="/" className="btn btn-sm btn-outline-dark mb-4">← Back to catalog</NavLink>

            {isLoading && (
                <div className="text-center my-5 py-5">
                    <div className="spinner-border text-warning" role="status">
                        <span className="visually-hidden">Loading...</span>
                    </div>
                </div>
            )}

            {error && <p className="text-danger">{error}</p>}

            {!isLoading && movie && (
                <>
                    <div className="d-flex justify-content-between align-items-start mb-2">
                        <div>
                            <h2 className="fw-bolder mb-0">{movie.title}</h2>
                            <h6 className="text-muted">{movie.year} · {movie.director}</h6>
                        </div>
                        <span className="badge badge-genre fs-6">{movie.genre}</span>
                    </div>

                    {movie.description && <p className="mt-3">{movie.description}</p>}

                    {user.isAdmin() && (
                        <div className="d-flex gap-2 mb-4">
                            <NavLink to={`/editMovie/${movie._id}`} className="btn btn-sm btn-marquee">Edit</NavLink>
                            <button className="btn btn-sm btn-outline-danger" onClick={deleteMovie}>Delete</button>
                        </div>
                    )}

                    <hr />

                    <CommentSection
                        movieId={movie._id}
                        comments={comments}
                        onCommentAdded={(comment) => setComments([...comments, comment])}
                    />
                </>
            )}
        </div>
    );
}
