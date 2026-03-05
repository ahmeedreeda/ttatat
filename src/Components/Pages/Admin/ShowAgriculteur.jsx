import axios from 'axios';
import React, { useEffect, useState } from 'react'
import "./ShowAgriculteur.css"

function ShowAgriculteur() {
    const [agriculteur , setAgriculteur] = useState([]);
    useEffect(() => {
        axios.get("http://192.168.1.101/App/back-end/gitAgreculteur.php").then(
            res => setAgriculteur(res.data)
        ).catch(
            err => console.error(err)
        )
    },[])
    console.log(agriculteur)
  return (
     <div className="table-container">
      <table>
        <thead>
          <tr>
            <th>CIN</th>
            <th>Nom</th>
            <th>Prenom</th>
            <th>Ville</th>
            <th>Date Naissance</th>
            <th>Telephone</th>
            <th>Email</th>
          </tr>
        </thead>
        <tbody>
          {agriculteur.map(a => (
            <tr key={a.CIN}>
              <td>{a.CIN}</td>
              <td>{a.nom}</td>
              <td>{a.prenom}</td>
              <td>{a.ville}</td>
              <td>{a.date_naissance}</td>
              <td>{a.N_tel}</td>
              <td>{a.email}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}


export default ShowAgriculteur
