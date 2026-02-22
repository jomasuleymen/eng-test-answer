import { Navigate, Route, Routes } from 'react-router-dom';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { LoginPage } from '@/pages/LoginPage';
import { RoundsPage } from '@/pages/RoundsPage';
import { RoundPage } from '@/pages/RoundPage';

export function AppRouter() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route element={<ProtectedRoute />}>
        <Route path="/rounds" element={<RoundsPage />} />
        <Route path="/rounds/:id" element={<RoundPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/rounds" replace />} />
    </Routes>
  );
}
