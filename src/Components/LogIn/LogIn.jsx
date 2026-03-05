import React, { useState } from 'react'
import './LogIn.css'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'
import SignUpError from '../Alerts/SignUpError';
import SingUpSuccess from '../Alerts/SingUpSuccess';

function LogIn() {
  const navigate = useNavigate();
  const [message,setMessage] = useState('')
  const [form, setForm] = useState({
    cin: "",
    password: ""
  });
  const [success,setSuccess] = useState()
  const handleChange = (e) => {
    setForm({...form, [e.target.name]: e.target.value});
  };


  const handleSubmit = async (e) => {
    e.preventDefault()
      const res = await axios.post('http://192.168.1.101/App/back-end/logIn.php',form);
      if(res.data.success){
        setMessage(res.data.message)
        setSuccess(res.data.success)
        if(res.data.user.role === "user"){
          localStorage.setItem("user", JSON.stringify(res.data.user));
          navigate(`/user/${res.data.user.cin}`)
        }else{
          localStorage.setItem("admin", JSON.stringify(res.data.user));
          navigate('/admin/profileAdmin')
        }
      }
      else{
        setMessage(res.data.message)
        setSuccess(res.data.success)
      }
  }

  return (
    <div className="login-container">

      <div className="login-card">
        {/* Logo Section */}
        <div className="login-left">
          <img
            src={`${process.env.PUBLIC_URL}/images/logo-clients-avs-440x21013.png`}
            alt="logo"
          />
        </div>

        {/* Form Section */}
        <div className="login-right">
          <form onSubmit={handleSubmit}>
            {success === false 
                    ?  <SignUpError msg={message}/>
                    : null
                  }

            <h2>Log In</h2>

            <input
              type="text"
              placeholder="Cin"
              value={form.cin}
              onChange={handleChange}
              name='cin'
            />

            <input
              type="password"
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
              name='password'
            />

            <button type="submit">Log In</button>
            <div className="register-link">
                <Link to="/register">Creer un Compte</Link>
            </div>

          </form>
        </div>

      </div>

    </div>
  )
}

export default LogIn