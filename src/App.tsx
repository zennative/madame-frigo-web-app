import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.scss';
import { Layout } from './components/Layout';

 const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path={"*"} element={<Layout />}></Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;
