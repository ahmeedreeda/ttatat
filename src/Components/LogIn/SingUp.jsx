import React, { useState } from "react";
import "./SingUp.css";
import { Link } from "react-router-dom";
import axios from "axios"
import SingUpSuccess from "../Alerts/SingUpSuccess";
import SignUpError from "../Alerts/SignUpError";

function SingUp() {

  const [formData, setFormData] = useState({
    cin: "",
    nom: "",
    prenom: "",
    dateNaissance: "",
    ville: "",
    telephone: "",
    email: "",
    password: ""
  });
  const [message,setMessage] = useState("");
  const [success , setSuccess] = useState()
 


  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try{
      const res = await axios.post(
        "http://192.168.1.101/App/back-end/register.php" , formData
      );
      setMessage(res.data.message)
      setSuccess(res.data.success)
    }catch(err){
      console.error(err);
      setMessage("chi haja machi hya hadik")
    }
    console.log(formData)
    setFormData({
    cin: "",
    nom: "",
    prenom: "",
    dateNaissance: "",
    ville: "",
    telephone: "",
    email: "",
    password: ""
  })

  };

  return (
    <div className="register-container">

      <div className="register-card">

        {/* LEFT SIDE IMAGE */}
        <div className="register-left">
          <img
            src={`${process.env.PUBLIC_URL}/images/logo-clients-avs-440x21013.png`}
            alt="logo"
          />
        </div>

        {/* RIGHT SIDE FORM */}
        <div className="register-right">
          <form onSubmit={handleSubmit}>
                  {success === true 
                    ? <SingUpSuccess />
                    : success === false 
                      ? <SignUpError msg={message} /> 
                      : null
                  }

            <h2>Créer un Compte</h2>

            <input type="text" name="cin" placeholder="CIN"
              value={formData.cin} onChange={handleChange} />

            <input type="text" name="nom" placeholder="Nom"
              value={formData.nom} onChange={handleChange} />

            <input type="text" name="prenom" placeholder="Prénom"
              value={formData.prenom} onChange={handleChange} />

            <input type="date" name="dateNaissance"
              value={formData.dateNaissance} onChange={handleChange}  />

            <input type="text" name="ville" placeholder="Ville"
              value={formData.ville} onChange={handleChange} />

            <input type="text" name="telephone" placeholder="Numéro de téléphone"
              value={formData.telephone} onChange={handleChange} />

            <input type="email" name="email" placeholder="Email"
              value={formData.email} onChange={handleChange} />

            <input type="password" name="password" placeholder="Mot de passe"
              value={formData.password} onChange={handleChange} />

            <button type="submit">S'inscrire</button>
             <div className="LogIn-link">
                <Link to="/logIn">Connexion</Link>
            </div>
          </form>
        </div>

      </div>

    </div>
  );
}

export default SingUp;