import logo from './logo.svg';
import './App.css';
import Header from './Components/header/Header';
import Body from './Components/Body/Body';
import { Route, Routes } from 'react-router-dom';
import LogIn from './Components/LogIn/LogIn';
import SingUp from './Components/LogIn/SingUp';
import UserHome from './Components/Pages/Users/UserHome';
import AdminHome from './Components/Pages/Admin/AdminHome';
import ProtectedRouteUser from './ProtectedRouteUser';
import ProtectedRouteAdmin from './ProtectedRouteAdmin';
import NotFound from './Components/NotFound';
import ProfileAdmin from './Components/Pages/Admin/ProfileAdmin';
import ShowAgriculteur from './Components/Pages/Admin/ShowAgriculteur';

function App() {
  return (
        <>
        <Routes>
          <Route path='/' element={<><Header/><Body/></>}/>
          <Route path='/logIn' element={<><Header/><LogIn/></>}/>
          <Route path='/register' element={<><Header/> <SingUp/></>}/> 
          <Route path="/user/:cin" element={<ProtectedRouteUser>
                                                    <UserHome />
                                                    </ProtectedRouteUser>} />
          <Route path='/admin' element = {<ProtectedRouteAdmin>
                                                    <AdminHome/>
                                              </ProtectedRouteAdmin>}>
                <Route path='profileAdmin' element={<ProfileAdmin/>}  />
                <Route path='agriculteur' element={<ShowAgriculteur/>}  />



          </Route>



                <Route path='*' element={<NotFound/>} />
        </Routes>
            
            
        </>
  );
}

export default App;
