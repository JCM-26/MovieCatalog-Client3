# Movie Catalog Client

A React + Vite front end for the [movieApp-Mag-abo](https://github.com/JCM-26/movieApp-Mag-abo) API, structured the same way as [JCM-26/s69](https://github.com/JCM-26/s69) (React 19, Vite, Bootstrap, axios, react-router-dom, a shared `UserContext`, an `api.js` axios instance).

## Setup

```bash
npm install
npm run dev
```

By default the client talks to `http://localhost:4000` (see `.env`, `VITE_MOVIE_API`). Update that value if your API runs elsewhere.

Run the API alongside it (see that repo's own README for its `.env` — it needs `MONGO_URI` and `JWT_SECRET`):

```bash
npm install
npm run dev   # API listens on port 4000
```

## Pages & routes

| Route | Page | Notes |
|---|---|---|
| `/login` | Login / Register | Register can optionally set `isAdmin` (the API allows this for demo purposes) |
| `/` | Home | Movie list, filter by genre/director/year, pagination |
| `/movies/:id` | Movie detail | Shows the movie, comments, and lets any logged-in user add a comment |
| `/addMovie` | Add movie | Admin only |
| `/editMovie/:id` | Edit movie | Admin only |

## API mapping

The API's own README documents its routes without their mount prefixes; in `index.js` they're actually mounted under `/users`, `/movies`, and `/comments`. This client calls the real paths:

| Client action | Request |
|---|---|
| Register | `POST /users/register` |
| Login | `POST /users/login` |
| List movies | `GET /movies/getMovies?genre=&director=&year=&page=&limit=` |
| Movie detail | `GET /movies/getMovie/:id` |
| Add movie (admin) | `POST /movies/addMovie` |
| Update movie (admin) | `PUT /movies/updateMovie/:id` |
| Delete movie (admin) | `DELETE /movies/deleteMovie/:id` |
| Add comment | `POST /comments/addComment/:movieId` |
| List comments | `GET /comments/getComments/:movieId` |

The JWT returned on login/register is stored in `localStorage` and attached as `Authorization: Bearer <token>` on every request by the axios interceptor in `src/api.js`. The logged-in user's `isAdmin` flag is also stored, so the UI hides Add/Edit/Delete controls from non-admin accounts (the API would reject those calls anyway with a 403).

## Project structure

```
movie-catalog-client/
├── src/
│   ├── api.js                  # axios instance + auth header interceptor
│   ├── App.jsx                 # routes + auth context provider
│   ├── main.jsx
│   ├── context/
│   │   └── UserContext.js
│   ├── components/
│   │   ├── MovieCard.jsx
│   │   ├── AddMovieForm.jsx
│   │   ├── EditMovieForm.jsx
│   │   └── CommentSection.jsx
│   └── pages/
│       ├── Login.jsx
│       ├── Home.jsx
│       ├── MovieDetail.jsx
│       ├── AddMovie.jsx
│       └── EditMovie.jsx
├── index.html
├── vite.config.js
└── .env                        # VITE_MOVIE_API
```
