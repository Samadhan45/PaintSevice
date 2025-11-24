import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Gallery from './pages/Gallery';
import ColorConsultation from './pages/ColorConsultation';
import Blog from './pages/Blog';
import Contact from './pages/Contact';
import ColorCatalogue from './pages/ColorCatalogue';
import ProductCatalogue from './pages/ProductCatalogue';
import ColorDetail from './pages/ColorDetail';
import PaintCalculator from './pages/PaintCalculator';
import LoadingScreen from './components/LoadingScreen';
import CustomCursor from './components/CustomCursor';
import StickyMobileCTA from './components/StickyMobileCTA';
import ScrollToTop from './components/ScrollToTop';

const AppContent = () => {
  const location = useLocation();
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/colors" element={<ColorCatalogue />} />
        <Route path="/colors/:id" element={<ColorDetail />} />
        <Route path="/products" element={<ProductCatalogue />} />
        <Route path="/calculator" element={<PaintCalculator />} />
        <Route path="/color-consultation" element={<ColorConsultation />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
      <StickyMobileCTA />
    </>
  );
};

const App = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => setLoading(false), 2000);
  }, []);

  return (
    <ThemeProvider>
      <Router>
        {loading ? <LoadingScreen /> : (
          <div className="cursor-none">
            <CustomCursor />
            <AppContent />
          </div>
        )}
      </Router>
    </ThemeProvider>
  );
};

export default App;
