import React, {useEffect} from 'react';

function ForgotPassword() {

    useEffect(() => {
        document.body.className = "account-page bg-white";

        return () => {
            document.body.className = ""; // cleanup when leaving page
        };
    }, []);
    return (
        <div className="main-wrapper">
            <div className="account-content">
                <div className="login-wrapper login-new">
                    <div className="row w-100">
                        <div className="col-lg-5 mx-auto">
                            <div className="login-content user-login">
                                <div className="login-logo">
                                    <img src="assets/img/logo.svg" alt="img"/>
                                        <a href="index.html" className="login-logo logo-white">
                                            <img src="assets/img/logo-white.svg"  alt="Img"/>
                                        </a>
                                </div>
                                <form action="email-verification-3.html">
                                    <div className="card">
                                        <div className="card-body p-5">
                                            <div className="login-userheading">
                                                <h3>Forgot password?</h3>
                                                <h4>If you forgot your password, well, then we’ll email you instructions to reset your password.</h4>
                                            </div>
                                            <div className="mb-3">
                                                <label className="form-label">Email <span className="text-danger"> *</span></label>
                                                <div className="input-group">
                                                    <input type="text" value="" className="form-control border-end-0"/>
                                                    <span className="input-group-text border-start-0">
                                                        <i className="ti ti-mail"></i>
                                                    </span>
                                                </div>
                                            </div>
                                            <div className="form-login">
                                                <button type="submit" className="btn btn-login">Sign Up</button>
                                            </div>
                                            <div className="signinform text-center">
                                                <h4>Return to<a href="signin-3.html" className="hover-a"> login </a></h4>
                                            </div>
                                            <div className="form-setlogin or-text">
                                                <h4>OR</h4>
                                            </div>
                                        </div>
                                    </div>
                                </form>
                            </div>
                            <div className="my-4 d-flex justify-content-center align-items-center copyright-text">
                                <p>Copyright &copy; 2025 DreamsPOS</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ForgotPassword;