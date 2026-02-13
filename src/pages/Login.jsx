import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth.js";

function Login() {

    const { login, fetchUser, user, loading, error } = useAuth();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    useEffect(() => {
        document.body.className = "account-page bg-white";
        return () => {
            document.body.className = "";
        };
    }, []);

    // 🔹 Redirection automatique après login
    useEffect(() => {
        if (user) {
            navigate("/products"); // ou dashboard
        }
    }, [user]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await login(email, password); // POST /login
            await fetchUser();            // GET /api/me
        } catch (err) {
            console.error("Erreur login :", err);
        }
    };

    return (
        <div className="main-wrapper">
            <div className="account-content">
                <div className="login-wrapper login-new">
                    <div className="row w-100">
                        <div className="col-lg-5 mx-auto">
                            <div className="login-content user-login">

                                <div className="login-logo">
                                    <img src="assets/img/logo.svg" alt="img" />
                                    <a href="index.html" className="login-logo logo-white">
                                        <img src="assets/img/logo-white.svg" alt="Img" />
                                    </a>
                                </div>

                                <form onSubmit={handleSubmit}>
                                    {error && <p style={{ color: "red" }}>{error}</p>}

                                    <div className="card">
                                        <div className="card-body p-5">
                                            <div className="login-userheading">
                                                <h3>Sign In</h3>
                                                <h4>Access the Dreamspos panel using your email and passcode.</h4>
                                            </div>

                                            <div className="mb-3">
                                                <label className="form-label">
                                                    Email <span className="text-danger">*</span>
                                                </label>
                                                <div className="input-group">
                                                    <input
                                                        type="text"
                                                        className="form-control border-end-0"
                                                        value={email}
                                                        onChange={(e) => setEmail(e.target.value)}
                                                        required
                                                    />
                                                    <span className="input-group-text border-start-0">
                                                        <i className="ti ti-mail"></i>
                                                    </span>
                                                </div>
                                            </div>

                                            <div className="mb-3">
                                                <label className="form-label">
                                                    Password <span className="text-danger">*</span>
                                                </label>
                                                <div className="pass-group">
                                                    <input
                                                        type="password"
                                                        className="pass-input form-control"
                                                        value={password}
                                                        onChange={(e) => setPassword(e.target.value)}
                                                        required
                                                    />
                                                    <span className="ti toggle-password ti-eye-off text-gray-9"></span>
                                                </div>
                                            </div>

                                            <div className="form-login">
                                                <button
                                                    type="submit"
                                                    className="btn btn-primary w-100"
                                                    disabled={loading}
                                                >
                                                    {loading ? "Connexion..." : "Sign In"}
                                                </button>
                                            </div>

                                        </div>
                                    </div>
                                </form>

                            </div>

                            <div className="my-4 d-flex justify-content-center align-items-center copyright-text">
                                <p>Copyright © 2025 DreamsPOS</p>
                            </div>

                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Login;
