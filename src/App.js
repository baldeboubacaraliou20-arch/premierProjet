//import logo from './logo.svg';
import './index.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Login from './components/Login';
import RegistreDriver from './components/pages/Driver';
import Home from './components/Home';
import PassengerDashboard from './components/pages/Passager';
import DashboardAdmin from './components/pages/DashboardAdmin';
import DriverHome from './components/pages/drivers/DriverHome';
import DriverTrips from './components/pages/drivers/DriverHome';
import PassengerHome from './components/pages/passagers/PassengerHome';
import AdminDashboard from './components/pages/AdminDashboard';








function App() {
  return (
    <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home/>}/>
          <Route path="/login" element={<Login/>}/>
          <Route path="/accueill" element={<Home/>}/>
          <Route path="/register-driver" element={<RegistreDriver/>}/>
          <Route path="/Passager" element={<PassengerDashboard/>}/>
          <Route path="/admin" element={<AdminDashboard/>}/>
          <Route path="/driver-menu" element={<DriverHome/>}/>
          <Route path="/passenger-menu" element={<PassengerHome/>}/>
          
          
        </Routes>

    </BrowserRouter>
  );
}

export default App;
