import React from 'react'
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';

// Pages
import Home from './Pages/Home';
import About from './Pages/About';
import Contact from './Pages/Contact';
import Destination from './Pages/Destination';
import NavBar from './Components/Navlink.jsx';
import Footer from './Components/Footer.jsx';
import DestinationDetail from './Pages/DestinationDetail.jsx'
import LoginPage from './Pages/Login.jsx';
import RegisterPage from './Pages/Signup.jsx';
import VerifyPage from './Pages/Verify.jsx';
import Tour from './Pages/Tour.jsx';
import BookingPage from './Pages/Booking.jsx';
import PrivateRoute from './Components/PrivateRoute.jsx';


function App() {
  return (
    
  <Router>
    <NavBar/>
  <Routes>
    {/* Public Routes */}
    {/* Client Pages with MainLayout */}
    <Route path="/" element={<Home/>}/>
    <Route path="/login" element={<LoginPage/>} />
    <Route path="/signup" element={<RegisterPage/>}/>
    <Route path="/verify" element={<VerifyPage />} />

    {/* Protected Routes */}
    <Route path="/about" element={<PrivateRoute><About/></PrivateRoute>}/>
    <Route path="/book-your-ticket" element={<PrivateRoute><BookingPage/></PrivateRoute>}/>
    <Route path="/tour" element={<PrivateRoute><Tour/></PrivateRoute>}/>
    <Route path="/destination" element={<PrivateRoute><Destination/></PrivateRoute>}/>
    <Route path="/destination/:id" element={<PrivateRoute><DestinationDetail/></PrivateRoute>} />
    <Route path="/contact-us" element={<PrivateRoute><Contact/></PrivateRoute>}/>
    

    </Routes>
    <Footer/>
    </Router>
);
}
export default App;