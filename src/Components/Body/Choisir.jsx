import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCheckCircle } from '@fortawesome/free-solid-svg-icons';
import './Choisir.css';

function Choisir() {
  const points = [
    "Interface simple",
    "Rapide",
    "Sécurisé",
    "Disponible 24/7"
  ];

  return (
    <section className="choisir-section">
      <div className="container">
        <h2 className="section-title">Pourquoi nous choisir ?</h2>
        <div className="points-container">
          {points.map((point, index) => (
            <div key={index} className="point-card">
              <FontAwesomeIcon icon={faCheckCircle} size="2x" className="icon"/>
              <p>{point}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Choisir;