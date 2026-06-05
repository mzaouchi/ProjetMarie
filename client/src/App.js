import './App.css';
import Home from './Components/Home';
import NavAuth from './Components/NavAuth';
import {Route, Routes} from "react-router-dom"
import Register from './Components/Register';
import Login from './Components/Login';
import Profil from './Components/Profil';
import PrivateRoute from './Components/PrivateRoute';
import DisplayErrors from './Components/DisplayErrors';
import EditProfil from './Components/EditProfil';
import ServicesList from './Components/ServicesList';
import AddService from './Components/AddService';
import EditService from './Components/EditService';
import Contact from './Components/Contact';
function App() {
  return (
    <div>
      <NavAuth/>
      <DisplayErrors/>
      <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/Register' element={<Register/>}/>
          <Route path='/Login' element={<Login/>}/>
          <Route path='/Profil' element={<PrivateRoute><Profil/></PrivateRoute>}/>
          <Route path='/EditProfil' element={<EditProfil/>}/>
          <Route path='/ServicesList' element={<ServicesList/>}/>
          <Route path='/AddService' element={<AddService/>}/>
          <Route path='/EditService/:id' element={<EditService/>}/>
          <Route path='/Contact' element={<Contact/>}/>
      </Routes>
    </div>
  );
}

export default App;
