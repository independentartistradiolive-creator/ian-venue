import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { RadioProvider } from './context/RadioContext';
import CinematicStage from './components/CinematicStage';
import Navbar from './components/Navbar';
import PersistentPlayer from './components/PersistentPlayer';
import HomePage from './pages/HomePage';
import UncensoredPage from './pages/UncensoredPage';
import DirectoryPage from './pages/DirectoryPage';
import ArtistProfilePage from './pages/ArtistProfilePage';
import StudioPage from './pages/StudioPage';

export default function App() {
  return (
    <RadioProvider>
      <BrowserRouter>
        <CinematicStage />
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/uncensored" element={<UncensoredPage />} />
          <Route path="/artists" element={<DirectoryPage />} />
          <Route path="/artist/:slug" element={<ArtistProfilePage />} />
          <Route path="/studio" element={<StudioPage />} />
        </Routes>
        <PersistentPlayer />
      </BrowserRouter>
    </RadioProvider>
  );
}
