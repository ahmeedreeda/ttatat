import React from 'react'
import { useNavigate } from 'react-router-dom'

function UserHome() {

  const navigate = useNavigate(); // ✅ خاصها تكون هنا

  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/logIn"); // ✅ هادي الصحيحة
  };

  return (
    <div>
      Bonjour {user?.cin}
      <button className='btn btn-danger' onClick={handleLogout}>
        Deconnecter
      </button>
    </div>
  )
}

export default UserHome