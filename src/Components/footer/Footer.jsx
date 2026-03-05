import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFacebookF, faTwitter, faInstagram, faLinkedin } from '@fortawesome/free-brands-svg-icons';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Left */}
        <div className="footer-left">
          <h3>Contact</h3>
          <p>Téléphone: +212 6X XXX XXXX</p>
          <p>Email: <a href="mailto:contact@agri-platform.com">agrigateurmaroc@agri-platform.com</a></p>
        </div>

        {/* Center */}
        <div className="footer-center">
          <h3>About</h3>
          <p>
            Notre plateforme digitale est dédiée à la gestion et au suivi des dossiers agricoles de manière simple, rapide et sécurisée.
          </p>
        </div>

        {/* Right */}
        <div className="footer-right">
          <h3>Réseaux sociaux</h3>
          <div className="social-icons">
            <a href="#"><FontAwesomeIcon icon={faFacebookF} /></a>
            <a href="#"><FontAwesomeIcon icon={faTwitter} /></a>
            <a href="#"><FontAwesomeIcon icon={faInstagram} /></a>
            <a href="#"><FontAwesomeIcon icon={faLinkedin} /></a>
          </div>
        </div>

      </div>

      <div className="footer-bottom">
        &copy; {new Date().getFullYear()} AgriPlatform. Tous droits réservés.
      </div>
    </footer>
  );
}

export default Footer;