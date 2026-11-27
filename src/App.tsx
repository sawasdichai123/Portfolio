import { useState } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Lightbox } from './components/Lightbox';
import { SwarmRebuild } from './components/SwarmRebuild';
import { HomePage } from './pages/HomePage';
import { RobotProjectPage } from './pages/RobotProjectPage';
import { SundaeProjectPage } from './pages/SundaeProjectPage';
import { PosProjectPage } from './pages/PosProjectPage';
import { CryptoProjectPage } from './pages/CryptoProjectPage';
import type { LightboxPayload } from './types';

export function App() {
  const [lightboxPayload, setLightboxPayload] = useState<LightboxPayload | null>(null);

  return (
    <div className="min-h-screen flex flex-col bg-paper text-ink">
      <Navbar />
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage onOpenLightbox={setLightboxPayload} />} />
          <Route
            path="/projects/robot"
            element={<RobotProjectPage onOpenLightbox={setLightboxPayload} />}
          />
          <Route
            path="/projects/sundae"
            element={<SundaeProjectPage onOpenLightbox={setLightboxPayload} />}
          />
          <Route
            path="/projects/pos"
            element={<PosProjectPage onOpenLightbox={setLightboxPayload} />}
          />
          <Route
            path="/projects/crypto"
            element={<CryptoProjectPage onOpenLightbox={setLightboxPayload} />}
          />
          {/* Client-side fallbacks for legacy HTML links */}
          <Route path="/robot-project.html" element={<Navigate to="/projects/robot" replace />} />
          <Route path="/sundae-project.html" element={<Navigate to="/projects/sundae" replace />} />
          <Route path="/pos-project.html" element={<Navigate to="/projects/pos" replace />} />
          <Route path="/crypto-project.html" element={<Navigate to="/projects/crypto" replace />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
      <Footer />
      <Lightbox payload={lightboxPayload} onClose={() => setLightboxPayload(null)} />
      <SwarmRebuild />
    </div>
  );
}

export default App;
