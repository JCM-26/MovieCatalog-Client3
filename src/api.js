import axios from "axios";

// Create an instance of axios that we can use throughout our application.
// Use the environment variable VITE_MOVIE_API to set the base URL for our API.
// The movieApp-Mag-abo API mounts its routes at the root of these prefixes:
//   /users     -> register, login
//   /movies    -> addMovie, getMovies, getMovie/:id, updateMovie/:id, deleteMovie/:id
//   /comments  -> addComment/:movieId, getComments/:movieId
const api = axios.create({
    baseURL: import.meta.env.VITE_MOVIE_API,
});

// Add an interceptor to attach the Authorization header to every request.
// This is how we send the JWT to the server so protected routes recognize us.
api.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export default api;
