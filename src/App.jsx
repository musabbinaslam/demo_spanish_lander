import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './components/Home';
import LegalPrivacy from './components/LegalPrivacy';
import LegalTerms from './components/LegalTerms';
import LegalDisclaimer from './components/LegalDisclaimer';

function App() {
  return (
    <div className="min-h-screen flex flex-col font-sans bg-slate-50">
      <Header />

      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/privacy-policy" element={<LegalPrivacy />} />
          <Route path="/terms-of-service" element={<LegalTerms />} />
          <Route path="/disclaimer" element={<LegalDisclaimer />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;
