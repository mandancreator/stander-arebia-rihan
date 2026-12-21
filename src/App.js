import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import VerificationComp from './Verification/VerificationComp';
import Contact from './Contact/Contact';
import Home from './Home/Home';



function App() {
  return (
    <Router>
      <div>
       

        <Routes>
          <Route path="/verification" element={<VerificationComp/>} />
          <Route path="/contact" element={<Contact />} />
           <Route path="/" element={<Home />} /> 
          {/* <Route path="/MenuGride" element={<MenuGride />} /> */}
          {/* <Route path="/Services" element={<Services />} /> */}
          {/* <Route path="/About" element={<About />} /> */}
          {/* <Route path="/Accreditations" element={<Accreditations />} /> */}
          {/* <Route path="/Feedback" element={<Feedback />} /> */}





        </Routes>
      </div>
    </Router>
  );
}

export default App;
