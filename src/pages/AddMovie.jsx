import { NavLink, useNavigate } from 'react-router-dom';
import { useContext, useEffect } from 'react';

import UserContext from '../context/UserContext.js';

import AddMovieForm from '../components/AddMovieForm.jsx';

export default function AddMovie() {

    const user = useContext(UserContext)

    const navigate = useNavigate();

    useEffect(() => {
        if (!user.token) {
            navigate('/login')
        } else if (!user.isAdmin()) {
            navigate('/')
        }
    }, []);

    return (
        <div id="add-movie" className="container mx-auto my-5 px-2" style={{ maxWidth: "500px" }}>
            <h1 className="text-center">Add Movie</h1>

            <div>
                <NavLink to="/" className="btn btn-sm btn-dark mb-3">Go back</NavLink>

                <AddMovieForm />
            </div>
        </div>
    )
}
