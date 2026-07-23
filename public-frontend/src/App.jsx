import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import DynamicPage from './pages/DynamicPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<DynamicPage />} />
        <Route path="/:slug" element={<DynamicPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
