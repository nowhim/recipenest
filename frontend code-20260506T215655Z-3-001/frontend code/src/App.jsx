import { Routes, Route } from 'react-router-dom';
import Navbar          from './components/Navbar';
import Footer          from './components/Footer';
import ProtectedRoute  from './components/ProtectedRoute';

import HomePage        from './pages/HomePage';
import LoginPage       from './pages/LoginPage';
import RegisterPage    from './pages/RegisterPage';
import ChefsPage       from './pages/ChefsPage';
import ChefDetailPage  from './pages/ChefDetailPage';
import RecipesPage     from './pages/RecipesPage';
import DashboardPage   from './pages/DashboardPage';
import AddRecipePage   from './pages/AddRecipePage';
import EditRecipePage  from './pages/EditRecipePage';
import ProfileEditPage from './pages/ProfileEditPage';

export default function App() {
  return (
    <>
      <Navbar />

      <Routes>
        {/* Public routes */}
        <Route path="/"           element={<HomePage />} />
        <Route path="/login"      element={<LoginPage />} />
        <Route path="/register"   element={<RegisterPage />} />
        <Route path="/chefs"      element={<ChefsPage />} />
        <Route path="/chefs/:id"  element={<ChefDetailPage />} />
        <Route path="/recipes"    element={<RecipesPage />} />

        {/* Protected routes – require JWT */}
        <Route path="/dashboard" element={
          <ProtectedRoute><DashboardPage /></ProtectedRoute>
        } />
        <Route path="/add-recipe" element={
          <ProtectedRoute><AddRecipePage /></ProtectedRoute>
        } />
        <Route path="/edit-recipe/:id" element={
          <ProtectedRoute><EditRecipePage /></ProtectedRoute>
        } />
        <Route path="/profile-edit" element={
          <ProtectedRoute><ProfileEditPage /></ProtectedRoute>
        } />

        {/* 404 fallback */}
        <Route path="*" element={
          <div className="container page" style={{ textAlign: 'center', paddingTop: '6rem' }}>
            <div style={{ fontSize: '5rem', marginBottom: '1rem' }}>🍽️</div>
            <h2 style={{ fontFamily: 'var(--font-head)', fontSize: '3.5rem', color: 'var(--primary)', marginBottom: '.5rem' }}>404</h2>
            <p style={{ color: 'var(--muted)', fontSize: '1.1rem', marginBottom: '2rem' }}>This page doesn't exist.</p>
            <a href="/" className="btn btn-primary">Go Home</a>
          </div>
        } />
      </Routes>

      <Footer />
    </>
  );
}
