import { NavLink } from "react-router-dom";

export default function MovieCard({ movie }) {

    return (
        <div className="card movie-card p-3 mb-3">
            <div className="d-flex justify-content-between align-items-start">
                <div>
                    <h5 className="fw-bolder mb-1">{movie.title} <span className="text-muted fw-normal">({movie.year})</span></h5>
                    <h6 className="text-muted mb-2">Directed by {movie.director}</h6>
                    <span className="badge badge-genre">{movie.genre}</span>
                    {movie.description && (
                        <p className="mt-2 mb-0 small">{movie.description}</p>
                    )}
                </div>

                <NavLink to={`/movies/${movie._id}`} className="btn btn-sm btn-outline-dark flex-shrink-0 ms-3">
                    View
                </NavLink>
            </div>
        </div>
    )
}
