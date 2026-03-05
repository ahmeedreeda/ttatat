import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import React, { useState, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUser, faUsers, faRightFromBracket, faFileCircleCheck, faBars, faXmark, faFolder } from "@fortawesome/free-solid-svg-icons";
import "./DashboardAdmin.css";

function DashboardAdmin() {

    const navigate = useNavigate();
    const [isOpen, setIsOpen] = useState(false);

    const admin = JSON.parse(localStorage.getItem("admin"));

    useEffect(() => {
        if (!admin) {
            navigate("/login");
        }
    }, [admin, navigate]);

    const handleLogout = () => {
        const confirm = window.confirm('voulez vous deconnecter ??')
        if(confirm){
            localStorage.removeItem("admin");
            navigate("/login"); 
        }
    };

  return (
    <div className="dashboard-container">

      {/* Mobile Toggle Button */}
      <div className="mobile-header">
  
                {/* Left: Toggle Button */}
                <button 
                    className="menu-btn"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    <FontAwesomeIcon icon={isOpen ? faXmark : faBars} />
                </button>

                {/* Center: Logo */}
                <div className={`mobile-logo ${isOpen ? "hide-logo" : ""}`}>
                <img 
                    src={`${process.env.PUBLIC_URL}/images/logo-clients-avs-440x21013.png`} 
                    alt="logo" width={"130px"}                />
                </div>
                        </div>

      {/* Sidebar */}
      <div className={`sidebar ${isOpen ? "open" : ""}`}>
        <div className="logo-container">
            <img 
              src={`${process.env.PUBLIC_URL}/images/logo-clients-avs-440x21013.png`} 
              alt="logo"
            />
        </div>

        <ul className="nav flex-column mt-4">

          <li className="nav-item">
            <NavLink to="agriculteur" className={({isActive}) => "nav-link " + (isActive ? "active-link" : "")}>
              <FontAwesomeIcon icon={faUsers} /> Agriculteur
            </NavLink>
          </li>

          <li className="nav-item">
            <NavLink to="reservations" className={({isActive}) => "nav-link " + (isActive ? "active-link" : "")}>
              <FontAwesomeIcon icon={faFileCircleCheck} /> Demandes
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink to="reservations" className={({ isActive }) => "nav-link " + (isActive ? "active-link" : "")}>
                <FontAwesomeIcon icon={faFolder} /> Dossiers
                </NavLink>
          </li>

          <li className="nav-item">
            <NavLink to="profileAdmin" className={({isActive}) => "nav-link " + (isActive ? "active-link" : "")}>
              <FontAwesomeIcon icon={faUser} /> Profile
            </NavLink>
          </li>

          <li className="nav-item mt-5">
            <button className="nav-link link-danger logout-btn" onClick={handleLogout}>
              <FontAwesomeIcon icon={faRightFromBracket} /> Logout
            </button>
          </li>

        </ul>
      </div>

      {/* Content */}
      <div className="content">
        <Outlet />
      </div>

    </div>
  );
}

export default DashboardAdmin;