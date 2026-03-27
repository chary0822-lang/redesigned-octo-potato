import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { Ship, Anchor, MessageSquare, Camera } from 'lucide-react';
import Header from './components/Header';
import Home from './pages/Home';
import CatchArchive from './pages/CatchArchive';
import Community from './pages/Community';
import RigInfo from './pages/RigInfo';
import Videos from './pages/Videos';

function App() {
  return (
    <Router>
      <div className="app-container">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/archive" element={<CatchArchive />} />
            <Route path="/community" element={<Community />} />
            <Route path="/rigs" element={<RigInfo />} />
            <Route path="/videos" element={<Videos />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
