import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Home from './pages/Home';
import Dashboardhome from './pages/Dashboardhome'; // adjust path if needed
import IncidentHistory from './pages/IncidentHistory';


function App(){
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Landing/>} />
        <Route path='/login' element={<Login/>} />
        <Route path='/signup' element={<Signup/>} />
        <Route path='/home' element={<Home/>} />
        <Route path="/dashboard" element={<Dashboardhome/>} />
        <Route path="/incidents" element={<IncidentHistory />} />

        

      </Routes>
    </BrowserRouter>
  );
}
export default App;

// I have added this
{/* <Route path="/Dashboard" element={<Dashboard />} /> */}

