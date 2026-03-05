import React from 'react';
import './body.css';
import Services from './Services';
import { useNavigate } from 'react-router-dom';
import Choisir from './Choisir';
import Footer from '../footer/Footer';

function Body() {
  const navigate = useNavigate()
  return (
    <div>
      {/* Hero Section */}
      <section className="body-container">
        <div className="image-section">
          <img 
            src="https://i.pinimg.com/736x/9f/0e/69/9f0e690065d2864408e0fb7e8ebe6ca4.jpg" 
            alt="Agriculture" 
          />
        </div>

        <div className="text-section">
          <h1>Bienvenue sur la plateforme de Suivi des Dossiers Agricoles 🌿</h1>
          <p>
            Notre plateforme digitale est dédiée à la gestion et au suivi des dossiers des agriculteurs au niveau provincial.
            Elle permet de simplifier les procédures administratives et d’assurer une communication efficace entre les agriculteurs et l’administration.
          </p>
          <button onClick={() => navigate('/logIn')}>Découvrir Maintenant</button>
        </div>
      </section>

      {/* Services Section */}
      <Services />
      <Choisir/>
      <Footer/>
    </div>
  );
}

export default Body;