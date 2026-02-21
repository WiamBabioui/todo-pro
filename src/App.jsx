// App.jsx
// Routeur principal + Route Guard (protection des pages privées)
// Routes :
//   /            → redirige vers /login ou /tasks
//   /login       → LoginPage
//   /register    → RegisterPage
//   /tasks       → TaskListPage   ← protégée
//   /tasks/new   → TaskFormPage   ← protégée
//   /tasks/:id/edit → TaskFormPage ← protégée

import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import LoginPage    from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import TaskListPage from "./pages/TaskListPage";
import TaskFormPage from "./pages/TaskFormPage";

// ── Composant Route Guard ──────────────────────────────────
// Vérifie qu'un utilisateur est connecté avant d'afficher la page.
// Sinon, redirige vers /login.
function PrivateRoute({ children }) {
  const user = sessionStorage.getItem("currentUser");
  return user ? children : <Navigate to="/login" replace />;
}

// ── App ───────────────────────────────────────────────────
export default function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Redirection racine */}
        <Route path="/" element={<Navigate to="/login" replace />} />

        {/* Pages publiques */}
        <Route path="/login"    element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* Pages privées — accessibles seulement si connecté */}
        <Route
          path="/tasks"
          element={
            <PrivateRoute>
              <TaskListPage />
            </PrivateRoute>
          }
        />
        <Route
          path="/tasks/new"
          element={
            <PrivateRoute>
              <TaskFormPage />
            </PrivateRoute>
          }
        />
        <Route
          path="/tasks/:id/edit"
          element={
            <PrivateRoute>
              <TaskFormPage />
            </PrivateRoute>
          }
        />

        {/* Route 404 → retour login */}
        <Route path="*" element={<Navigate to="/login" replace />} />

      </Routes>
    </BrowserRouter>
  );
}
