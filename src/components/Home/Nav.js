import React, { useState, useEffect } from 'react';
import '../../styles/Nav.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import logo from '../../assets/img/TechnoDoc.png';
import profile from '../../assets/img/profile.jpeg';
import { Link, useLocation, useNavigate } from 'react-router-dom';

function Nav() {
    const location = useLocation();
    const navigate = useNavigate();

    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [profilePhoto, setProfilePhoto] = useState(null);
    const [userName, setUserName] = useState("");

    useEffect(() => {
        const user = localStorage.getItem("user");
        if (user) {
            const parsedUser = JSON.parse(user);
            setIsLoggedIn(true);
            setProfilePhoto(parsedUser.profilePhoto || profile);
            setUserName(parsedUser.name || "User");
        } else {
            setIsLoggedIn(false);
            setProfilePhoto(profile);
            setUserName("");
        }
    }, [location]);

    const handleLogout = () => {
        localStorage.removeItem("user");
        setIsLoggedIn(false);
        navigate("/login");
    };

    return (
        <nav className="navbar navbar-expand-lg bg-white shadow-sm custom-navbar px-3 py-2">
            <div className="container-fluid">
                {/* Logo */}
                <a className="navbar-brand" href="/">
                    <img src={logo} alt="TechnoDoc Logo" className='logo-img' />
                </a>

                <button
                    className="navbar-toggler custom-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarNav"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse" id="navbarNav">
                    <ul className="navbar-nav mx-auto">
                        <li className="nav-item px-2">
                            <a className="nav-link active" href="#home">Home</a>
                        </li>
                        <li className="nav-item px-2">
                            <a className="nav-link" href="#about">About</a>
                        </li>
                        <li className="nav-item px-2">
                            <a className="nav-link" href="#services">Services</a>
                        </li>
                        <li className="nav-item px-2">
                            <a className="nav-link" href="#departments">Departments</a>
                        </li>
                    </ul>
                    {!isLoggedIn ? (
                        <div className="d-flex gap-2">
                            <Link
                                to="/login"
                                className={`btn custom-btn-outline rounded-pill px-4 ${location.pathname === "/login" ? "active" : ""}`}
                            >
                                Login
                            </Link>
                            <Link to="/register" className="btn custom-btn-outline rounded-pill px-4">
                                Register
                            </Link>
                        </div>
                    ) : (
                        <div className="d-flex align-items-center gap-3">
                            <img
                                src={profile}
                                alt="Profile"
                                className="rounded-circle"
                                style={{ width: "40px", height: "40px", objectFit: "cover" }}
                            />
                            <button
                                onClick={handleLogout}
                                className="btn btn-outline-danger btn-sm rounded-pill px-3"
                            >
                                Logout
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </nav >
    );
}

export default Nav;
