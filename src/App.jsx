import React from 'react'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Home from './pages/Home.jsx';
import Product from './pages/Product.jsx';
import Gallery from './pages/Gallery.jsx';
import Experts from './pages/Team.jsx'
import Contact from './pages/Contact.jsx'

function App() {
  return (
    <>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          
          <Route path="/product" element={<Product />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/experts" element={<Experts />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </Router>
    </>
  )
}

export default App


