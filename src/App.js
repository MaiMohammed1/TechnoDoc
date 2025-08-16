import React from 'react';
import { Routes, Route } from 'react-router-dom';
import './App.css';

import Nav from './components/Home/Nav';
import Hero from './components/Home/Hero';
import About from './components/Home/About';
import Services from './components/Home/Services';
import Departments from './components/Home/Departments';
import Footer from './components/Home/Footer';
import Login from './components/Form/Login';
import Register from './components/Form/Register';
import Forgetpass from './components/Form/Forgetpass';
import Changepass from './components/Form/Changepass';
import EditDoctorProfile from './components/ProfileEdit/EditDoctorProfile';
import EditPatientProfile from './components/ProfileEdit/EditPatientProfile';

function HomePage() {
  return (
    <>
      <Nav />
      <Hero />
      <About />
      <Services />
      <Departments />
      <Footer />
    </>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/register" element={<Register />} />
      <Route path="/login" element={<Login />} />
      <Route path="/forget-password" element={<Forgetpass />} />
      <Route path="/change-password" element={<Changepass />} />
      <Route path="/doctor-profile" element={<EditDoctorProfile />} />
      <Route path="/patient-profile" element={<EditPatientProfile />} />
    </Routes>
  );
}

export default App;
