import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Navigation from './components/Navigation';
import Dashboard from './pages/Dashboard';
import DataUpload from './pages/DataUpload';
import Predictions from './pages/Predictions';
import Visualizations from './pages/Visualizations';
import Alerts from './pages/Alerts';
import './styles/main.css';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-chroma-50 font-elegant">
        <Navigation />
        <AnimatePresence mode="wait">
          <motion.main
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="container mx-auto px-4 py-8"
          >
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/upload" element={<DataUpload />} />
              <Route path="/predict" element={<Predictions />} />
              <Route path="/visualize" element={<Visualizations />} />
              <Route path="/alerts" element={<Alerts />} />
            </Routes>
          </motion.main>
        </AnimatePresence>
        
        {/* Elegant Footer */}
        <footer className="mt-16 border-t border-chroma-200 bg-white/50 backdrop-blur-sm">
          <div className="container mx-auto px-4 py-8">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <div className="mb-4 md:mb-0">
                <h2 className="text-2xl font-display font-bold text-chroma-900">ChromaShield AI</h2>
                <p className="text-gray-600 mt-2">Transforming environmental data into health intelligence</p>
              </div>
              <div className="text-center md:text-right">
                <p className="text-gray-500 text-sm">
                  © {new Date().getFullYear()} Environmental Health Intelligence Platform
                </p>
                <p className="text-gray-400 text-xs mt-1">
                  Ranipet-Vellore Region • Palar River Basin Protection Initiative
                </p>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;