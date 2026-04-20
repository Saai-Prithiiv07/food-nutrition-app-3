import { Routes, Route, Navigate } from 'react-router-dom';
import Home from '../pages/Home.jsx';
import DetailPage from '../pages/DetailPage.jsx';
import SavedPage from '../pages/SavedPage.jsx';

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/detail/:id" element={<DetailPage />} />
      <Route path="/saved" element={<SavedPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
