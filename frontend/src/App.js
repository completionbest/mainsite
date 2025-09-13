import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Navbar from './components/NavBar';
import VideoList from './components/VideoList';
import FilterPage from './components/FilterPage';
import ModelsPage from './components/ModelsPage';
import AddModelForm from './components/AddModelForm';
import AddVideoForm from './components/AddVideoForm';

function App() {
  return (
    <Router>
      <div className="app-container">
        <Navbar />
        <Routes>
          <Route path="/" element={<VideoList />} />
          <Route path="/filter" element={<FilterPage />} />
          <Route path="/actors" element={<ModelsPage />} />
          <Route path="/actors/:id" element={<div>Actor Profile (TBD)</div>} />
          <Route path="/add-model" element={<AddModelForm />} />
          <Route path="/add-video" element={<AddVideoForm />} />

          {/* --- NEW EDIT ROUTES --- */}
          <Route path="/edit-model/:id" element={<AddModelForm />} />
          <Route path="/edit-video/:id" element={<AddVideoForm />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;