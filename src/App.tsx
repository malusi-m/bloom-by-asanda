import { Routes, Route } from 'react-router-dom'
import Navbar from './sections/navbar/navbar'
import Footer from './sections/footer/footer'
import CartDrawer from './components/cart-drawer/cart-drawer'
import ScrollToHash from './components/scroll-to-hash/scroll-to-hash'
import Home from './pages/home/home'
import Shop from './pages/shop/shop'
import Contact from './pages/contact/contact'
import About from './pages/about/about'
import './App.css'
import { useEffect } from 'react';
import ReactGA from 'react-ga4';
import { Analytics } from '@vercel/analytics/next';

// Initialise with Measurement ID
ReactGA.initialize('G-7GP7JJQJR5');

function App() {
  useEffect(() => {
    //Send initial pageview event
    ReactGA.send({ hitType: 'pageview', page: window.location.pathname })
  }, [])

  return (
    <>
      <ScrollToHash />
      <Navbar />
      <CartDrawer />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
      <Analytics />
    </>
  )
}

export default App
