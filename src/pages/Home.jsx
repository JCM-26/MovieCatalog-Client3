import { useContext, useEffect, useState } from "react"
import UserContext from "../context/UserContext";
import { NavLink, useNavigate } from 'react-router-dom'
import api from "../api";

import MovieCard from "../components/MovieCard";

export default function Home() {

    // Access the user context to check if the user is logged in
    // and to log the user out
    const user = useContext(UserContext)
    const navigate = useNavigate()

    const [movies, setMovies] = useState([])
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState('')

    // Pagination + filters, mirroring the API's query params
    const [page, setPage] = useState(1)
    const [pages, setPages] = useState(1)
    const [total, setTotal] = useState(0)
    const limit = 9

    const [filters, setFilters] = useState({ genre: '', director: '', year: '' })

    const fetchMovies = async (pageToLoad = page) => {
        setIsLoading(true)
        setError('')
        try {
            const params = { page: pageToLoad, limit }
            if (filters.genre) params.genre = filters.genre
            if (filters.director) params.director = filters.director
            if (filters.year) params.year = filters.year

            const res = await api.get('/movies/getMovies', { params })
            setMovies(res.data.movies)
            setPage(res.data.page)
            setPages(res.data.pages)
            setTotal(res.data.total)
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to load movies')
        } finally {
            setIsLoading(false)
        }
    }

    const logout = () => {
        user.clearToken()
        navigate('/login')
    }

    // Analogous to onMounted in Vue: only runs once on component mount.
    useEffect(() => {
        if (!user.token) {
            navigate('/login')
        } else {
            fetchMovies(1)
        }
    }, [])

    const applyFilters = (e) => {
        e.preventDefault()
        fetchMovies(1)
    }

    const clearFilters = () => {
        setFilters({ genre: '', director: '', year: '' })
        setPage(1)
    }

    // Refetch whenever filters are cleared back to empty
    useEffect(() => {
        if (!filters.genre && !filters.director && !filters.year) {
            fetchMovies(1)
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [filters])

    return (
        <div id="home">
            <nav className="navbar navbar-marquee navbar-dark mb-4">
                <div className="container py-2">
                    <span className="navbar-brand mb-0 fw-bold">🎬 Movie Catalog</span>
                    <div className="d-flex align-items-center gap-2">
                        {user.user?.email && (
                            <span className="text-white-50 small d-none d-sm-inline">
                                {user.user.email}{user.isAdmin() ? ' · admin' : ''}
                            </span>
                        )}
                        <button className="btn btn-outline-light btn-sm" onClick={logout}>Logout</button>
                    </div>
                </div>
            </nav>

            <div className="container pb-5">
                <div className="d-flex justify-content-between align-items-center mb-3">
                    <h5 className="mb-0 text-muted">{total} movie{total === 1 ? '' : 's'}</h5>
                    {user.isAdmin() && (
                        <NavLink to="/addMovie" className="btn btn-marquee btn-sm">+ Add Movie</NavLink>
                    )}
                </div>

                <form className="row g-2 mb-4" onSubmit={applyFilters}>
                    <div className="col-sm-4">
                        <input
                            className="form-control"
                            placeholder="Filter by genre..."
                            value={filters.genre}
                            onChange={(e) => setFilters({ ...filters, genre: e.target.value })}
                        />
                    </div>
                    <div className="col-sm-4">
                        <input
                            className="form-control"
                            placeholder="Filter by director..."
                            value={filters.director}
                            onChange={(e) => setFilters({ ...filters, director: e.target.value })}
                        />
                    </div>
                    <div className="col-sm-2">
                        <input
                            className="form-control"
                            placeholder="Year"
                            type="number"
                            value={filters.year}
                            onChange={(e) => setFilters({ ...filters, year: e.target.value })}
                        />
                    </div>
                    <div className="col-sm-2 d-flex gap-2">
                        <button className="btn btn-dark flex-fill" type="submit">Search</button>
                        <button className="btn btn-outline-secondary" type="button" onClick={clearFilters}>Clear</button>
                    </div>
                </form>

                {error && <p className="text-danger">{error}</p>}

                {isLoading && (
                    <div className="text-center my-5 py-5">
                        <div className="spinner-border text-warning" role="status">
                            <span className="visually-hidden">Loading...</span>
                        </div>
                    </div>
                )}

                {!isLoading && !movies.length && (
                    <div className="text-center py-5">
                        <h5>No movies found.</h5>
                    </div>
                )}

                {!isLoading && movies.length > 0 && (
                    <div className="row">
                        {movies.map(movie => (
                            <div className="col-md-6" key={movie._id}>
                                <MovieCard movie={movie} />
                            </div>
                        ))}
                    </div>
                )}

                {pages > 1 && (
                    <div className="d-flex justify-content-center align-items-center gap-3 mt-3">
                        <button
                            className="btn btn-outline-dark btn-sm"
                            disabled={page <= 1}
                            onClick={() => fetchMovies(page - 1)}
                        >
                            Previous
                        </button>
                        <span className="small text-muted">Page {page} of {pages}</span>
                        <button
                            className="btn btn-outline-dark btn-sm"
                            disabled={page >= pages}
                            onClick={() => fetchMovies(page + 1)}
                        >
                            Next
                        </button>
                    </div>
                )}
            </div>
        </div>
    )
}
