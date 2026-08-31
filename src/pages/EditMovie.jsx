import { useContext, useEffect } from "react";
import { NavLink, useNavigate, useParams } from "react-router-dom";
import UserContext from "../context/UserContext";
import EditMovieForm from "../components/EditMovieForm";

export default function EditMovie() {

    const user = useContext(UserContext);
    const navigate = useNavigate();

    const { id } = useParams();

    useEffect(() => {
        if (!user.token) {
            navigate('/login')
        } else if (!user.isAdmin()) {
            navigate('/')
        }
    }, [])

    return (
        <div id="edit-movie" className="container mx-auto my-5 px-2" style={{ maxWidth: "500px" }}>
            <h1 className="text-center">Edit Movie</h1>
            <div className="d-flex justify-content-end">
                <NavLink to={`/movies/${id}`} className="btn btn-sm btn-dark mb-3">Go back</NavLink>
            </div>
            <EditMovieForm id={id} />
        </div>
    )
}
