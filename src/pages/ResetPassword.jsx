import React, {useEffect} from 'react';

function ResetPassword() {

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
                                <form action="">
                                    <div className="card">
                                        <div className="card-body p-5">
                                            <div className="login-userheading">
                                                <h3>Reset password?</h3>
                                                <h4>Enter New Password & Confirm Password to get inside</h4>
                                            </div>
                                            <div className="mb-3">
                                                <label className="form-label">Old Password <span className="text-danger"> *</span></label>
                                                <div className="pass-group">
                                                    <input type="password" className="pass-input form-control"/>
                                                        <span className="ti toggle-password ti-eye-off text-gray-9"></span>
                                                </div>
                                            </div>
                                            <div className="mb-3">
                                                <label className="form-label">New Password <span className="text-danger"> *</span></label>
                                                <div className="pass-group">
                                                    <input type="password" className="pass-inputs form-control"/>
                                                        <span className="ti toggle-passwords ti-eye-off text-gray-9"></span>
                                                </div>
                                            </div>
                                            <div className="mb-3">
                                                <label className="form-label">Confirm Password <span className="text-danger"> *</span></label>
                                                <div className="pass-group">
                                                    <input type="password" className="pass-inputa form-control"/>
                                                        <span className="ti toggle-passworda ti-eye-off text-gray-9"></span>
                                                </div>
                                            </div>
                                            <div className="form-login">
                                                <button type="submit" className="btn btn-login">Change Password</button>
                                            </div>
                                            <div className="signinform text-center mb-0">
                                                <h4>Return to <a href="signin-3.html" className="hover-a"> login </a></h4>
                                            </div>
                                        </div>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                    <div className="my-4 d-flex justify-content-center align-items-center copyright-text">
                        <p>Copyright &copy; 2025 DreamsPOS</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ResetPassword;