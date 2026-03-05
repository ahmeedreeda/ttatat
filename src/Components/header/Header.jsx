import React from 'react';
import { useNavigate } from 'react-router-dom';
import './header.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCircleInfo, faHouse, faPhone, faUser } from '@fortawesome/free-solid-svg-icons';

function Header() {
  const navigate = useNavigate();

  return (
    <div className="main-header">
      {/* Top header: Logo */}
      <header>
        <button
          onClick={() => navigate('/')}
          style={{ background: 'none', border: 'none', cursor: 'pointer' }}
        >
          <img
            src={`${process.env.PUBLIC_URL}/images/logo-clients-avs-440x21013.png`}
            alt="logo"
          />
        </button>
      </header>

      {/* Bottom header: Navigation */}
      <div className="bottom-header">
        <span onClick={() => navigate('/')}>
          <FontAwesomeIcon icon={faHouse} /> Home
        </span>
        <span>
          <FontAwesomeIcon icon={faPhone} /> Contact
        </span>
        <span>
          <FontAwesomeIcon icon={faCircleInfo} /> About
        </span>
        <span onClick={() => navigate('/logIn')}>
          <FontAwesomeIcon icon={faUser} /> Register / Login
        </span>
      </div>
    </div>
  );
}

export default Header;