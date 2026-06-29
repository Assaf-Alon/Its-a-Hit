import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { LandingPage } from './features/portal/LandingPage';
import { VinylTimelinePage } from './features/vinyl-timeline/VinylTimelinePage';
import { QuizClipTrimmer } from './features/admin/QuizClipTrimmer';

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/play" element={<VinylTimelinePage />} />
        <Route path="/play/:id" element={<VinylTimelinePage />} />
        <Route path="/trimmer" element={<QuizClipTrimmer />} />
        {/* Catch-all redirect to home */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </HashRouter>
  );
}

export default App;
