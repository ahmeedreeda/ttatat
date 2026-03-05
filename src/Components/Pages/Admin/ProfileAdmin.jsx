import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';

function ProfileAdmin() {

  const navigate = useNavigate();
  const [disable,setDisable] = useState(true)
  const admin = JSON.parse(localStorage.getItem("admin"));

  useEffect(() => {
    if (!admin) {
      navigate("/login");
    }
  }, [admin, navigate]);

  return (
    <div className="container-fluid p-4">

      <h2 className="mb-4">
        Bonjour {admin.nom} {admin.prenom}
      </h2>

      <form className="row g-3">

        <div className="col-md-6">
          <label className="form-label">CIN</label>
          <input type="text" className="form-control" value={admin.cin} disabled={disable}/>
        </div>

        <div className="col-md-6">
          <label className="form-label">Nom</label>
          <input type="text" className="form-control" value={admin.nom} disabled={disable}/>
        </div>

        <div className="col-md-6">
          <label className="form-label">Prénom</label>
          <input type="text" className="form-control" value={admin.prenom} disabled={disable}/>
        </div>

        <div className="col-md-6">
          <label className="form-label">Date Naissance</label>
          <input type="date" className="form-control" value={admin.dateNaissance} disabled={disable}/>
        </div>

        <div className="col-md-6">
          <label className="form-label">Ville</label>
          <input type="text" className="form-control" value={admin.ville} disabled={disable}/>
        </div>

        <div className="col-md-6">
          <label className="form-label">Telephone</label>
          <input type="text" className="form-control" value={admin.telephone} disabled={disable}/>
        </div>

        <div className="col-md-6">
          <label className="form-label">Email</label>
          <input type="email" className="form-control" value={admin.email} disabled={disable}/>
        </div>

        <div className="col-md-6">
          <label className="form-label">Role</label>
          <input type="text" className="form-control" value={admin.role} disabled/>
        </div>

      </form>

      <div className="mt-4 d-flex gap-3">

        <button
          type="button"
          className="btn btn-primary"
          onClick={() => setDisable(!disable)}
        >
          {(disable)?"Activer la modification" : "Desactiver la modification"}
        </button>

        {
          disable === false &&
          <button className="btn btn-success">
            Modifier
          </button>
        }

      </div>

    </div>
  )
}

export default ProfileAdmin