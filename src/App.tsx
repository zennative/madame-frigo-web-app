import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Home } from './components/Home';
import { Frigo } from './components/Frigo';
import logo from './logo.svg';
import './App.css';

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/home" />} />
        <Route path="/home" element={<Home />} />
        <Route path="/frigo" element={<Frigo />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
