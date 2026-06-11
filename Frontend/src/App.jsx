import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom';
import MisSolicitudes from './pages/MisSolicitudes';
import SolicitudCupo from './pages/SolicitudCupo';
import DashboardAdmin from './pages/DashboardAdmin';
import Login from './pages/Login';
import './App.css';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userRole, setUserRole] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const rol = localStorage.getItem('rol');
    if (token) {
      setIsAuthenticated(true);
      setUserRole(rol);
    }
  }, []);

  const handleLogout = () => {
    localStorage.clear(); // Limpia todo de un golpe
    setIsAuthenticated(false);
    setUserRole(null);
  };

  return (
    <Router>
      <div className="app-container">
        {isAuthenticated && (
          <nav className="navbar">
            <div className="nav-brand">
              <h2>UNPHU Cupos</h2>
              <span>Escuela de Informática</span>
            </div>
            <div className="nav-links">
              <span style={{ marginRight: '1rem', color: '#666' }}>
                Hola, {localStorage.getItem('estudianteNombre')}
              </span>
              
              {/* Vistas solo para Estudiantes */}
              {userRole === 'Estudiante' && (
                <>
                  <Link to="/">Mis Solicitudes</Link>
                  <Link to="/nueva-solicitud" className="btn-primary">Solicitar Cupo</Link>
                </>
              )}

              {/* Vista solo para Administradores */}
              {userRole === 'Admin' && (
                <Link to="/admin" style={{ color: '#856404', fontWeight: 'bold' }}>Panel Admin</Link>
              )}

              <button onClick={handleLogout} style={{ marginLeft: '1rem', background: 'none', border: 'none', color: '#dc3545', cursor: 'pointer', fontWeight: 'bold' }}>
                Salir
              </button>
            </div>
          </nav>
        )}
        
        <main className="main-content">
          <Routes>
            <Route 
              path="/login" 
              element={!isAuthenticated ? <Login onLogin={(status) => {
                setIsAuthenticated(status);
                setUserRole(localStorage.getItem('rol'));
              }} /> : <Navigate to={userRole === 'Admin' ? '/admin' : '/'} />} 
            />
            
            {/* Rutas Estudiante */}
            <Route 
              path="/" 
              element={isAuthenticated && userRole === 'Estudiante' ? <MisSolicitudes /> : <Navigate to="/login" />} 
            />
            <Route 
              path="/nueva-solicitud" 
              element={isAuthenticated && userRole === 'Estudiante' ? <SolicitudCupo /> : <Navigate to="/login" />} 
            />

            {/* Ruta Admin */}
            <Route 
              path="/admin" 
              element={isAuthenticated && userRole === 'Admin' ? <DashboardAdmin /> : <Navigate to="/login" />} 
            />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;