import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Hero from './components/Hero';
import Dashboard from './components/Dashboard';
import PersonaBuilder from './components/PersonaBuilder';
import MarketSegmentation from './components/MarketSegmentation';
import ProblemPrioritization from './components/ProblemPrioritization';
import RapidValidation from './components/RapidValidation';
import { AppProvider } from './context/AppContext';

function App() {
  return (
    <AppProvider>
      <Router>
        <div className="min-h-screen bg-gray-50">
          <Header />
          <Routes>
            <Route path="/" element={<Hero />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/persona-builder" element={<PersonaBuilder />} />
            <Route path="/market-segmentation" element={<MarketSegmentation />} />
            <Route path="/problem-prioritization" element={<ProblemPrioritization />} />
            <Route path="/rapid-validation" element={<RapidValidation />} />
          </Routes>
        </div>
      </Router>
    </AppProvider>
  );
}

export default App;