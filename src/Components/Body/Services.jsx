import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFolderOpen,
  faFileArrowDown,
  faShieldHalved,
  faChartLine,
} from "@fortawesome/free-solid-svg-icons";

function Services() {
  return (
    <div className="container my-5">

      <div className="text-center mb-5">
        <h2 className="fw-bold">Nos Services</h2>
        <p className="text-muted">
          Une plateforme moderne pour faciliter la gestion et le suivi de vos dossiers.
        </p>
      </div>

      <div className="row g-4">

        {/* Card 1 */}
        <div className="col-md-6 col-lg-3">
          <div className="card text-center shadow-sm h-100 p-4 border-0">
            <div className="mb-3">
              <FontAwesomeIcon icon={faFolderOpen} size="2x" className="text-primary" />
            </div>
            <h5 className="fw-semibold">Gestion des dossiers</h5>
            <p className="text-muted">
              Organisation et gestion efficace de tous vos dossiers en ligne.
            </p>
          </div>
        </div>

        {/* Card 2 */}
        <div className="col-md-6 col-lg-3">
          <div className="card text-center shadow-sm h-100 p-4 border-0">
            <div className="mb-3">
              <FontAwesomeIcon icon={faFileArrowDown} size="2x" className="text-success" />
            </div>
            <h5 className="fw-semibold">Téléchargement des documents</h5>
            <p className="text-muted">
              Téléchargez vos documents en toute simplicité et sécurité.
            </p>
          </div>
        </div>

        {/* Card 3 */}
        <div className="col-md-6 col-lg-3">
          <div className="card text-center shadow-sm h-100 p-4 border-0">
            <div className="mb-3">
              <FontAwesomeIcon icon={faShieldHalved} size="2x" className="text-danger" />
            </div>
            <h5 className="fw-semibold">Sécurité des comptes</h5>
            <p className="text-muted">
              Protection avancée de vos données et informations personnelles.
            </p>
          </div>
        </div>

        {/* Card 4 */}
        <div className="col-md-6 col-lg-3">
          <div className="card text-center shadow-sm h-100 p-4 border-0">
            <div className="mb-3">
              <FontAwesomeIcon icon={faChartLine} size="2x" className="text-warning" />
            </div>
            <h5 className="fw-semibold">Suivi en temps réel</h5>
            <p className="text-muted">
              Consultez l'état de vos dossiers en temps réel.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Services;