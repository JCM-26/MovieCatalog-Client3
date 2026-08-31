import { useContext, useEffect, useState } from "react"
import UserContext from "../context/UserContext";
import api from "../api";
import { useNavigate } from "react-router-dom";

export default function Login() {

    const navigate = useNavigate()

    const user = useContext(UserContext)

    // Initialize the states
    const [isRegister, setIsRegister] = useState(false)
    const [form, setForm] = useState({
        email: '',
        password: '',
        isAdmin: false
    })
    const [error, setError] = useState('')
    const [isLoading, setIsLoading] = useState(false)

    const submit = async () => {
        setError('')
        setIsLoading(true)
        try {
            const route = isRegister ? 'register' : 'login'
            const payload = isRegister
                ? { email: form.email, password: form.password, isAdmin: form.isAdmin }
                : { email: form.email, password: form.password }

            const res = await api.post(`/users/${route}`, payload)

            user.setNewToken(res.data.token, res.data.user)

            // Redirect to the home page once logged in
            navigate('/')

        } catch (err) {
            setError(err.response?.data?.message || 'Something went wrong')
        } finally {
            setIsLoading(false)
        }
    }

    useEffect(() => {
        if (user.token) {
            // Redirect to the home page when the user is already logged in
            navigate('/')
        }
    }, []) //dependency array

    return (
        <div className="container d-flex justify-content-center align-items-center" style={{ minHeight: "100vh" }}>
            <div className="card p-4" style={{ width: "100%", maxWidth: "400px" }}>

                <h4 className="mb-1 text-center">🎬 Movie Catalog</h4>
                <p className="text-center text-muted small mb-3">{isRegister ? 'Create an account' : 'Sign in to browse'}</p>

                <form onSubmit={(e) => { e.preventDefault(); submit() }}>
                    <input
                        type="email"
                        className="form-control mb-2"
                        placeholder="Email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                    />
                    <input
                        type="password"
                        className="form-control mb-3"
                        placeholder="Password"
                        value={form.password}
                        onChange={(e) => setForm({ ...form, password: e.target.value })}
                    />

                    {isRegister && (
                        <div className="form-check mb-3">
                            <input
                                type="checkbox"
                                className="form-check-input"
                                id="isAdminCheck"
                                checked={form.isAdmin}
                                onChange={(e) => setForm({ ...form, isAdmin: e.target.checked })}
                            />
                            <label className="form-check-label" htmlFor="isAdminCheck">
                                Register as admin (can add/edit/delete movies)
                            </label>
                        </div>
                    )}

                    <button className="btn btn-marquee w-100" disabled={isLoading}>
                        {isLoading ? 'Please wait...' : (isRegister ? 'Register' : 'Login')}
                    </button>
                </form>

                <div className="mt-3 text-center">
                    <button className="btn btn-link" onClick={() => setIsRegister(!isRegister)}>
                        {isRegister ? 'Already have an account?' : 'Need an account?'}
                    </button>
                </div>

                {error && <p className="text-danger text-center mb-0">{error}</p>}

            </div>
        </div>
    )
}
