// src/App.tsx
import { BrowserRouter, Routes, Route } from 'react-router-dom';
// Importaremos los componentes de página que crearemos
import DocumentosPage from './pages/DocumentosPage';
import ReportePage from './pages/ReportePage.tsx';
import LoginPage from './pages/LoginPage'; // Para la autenticación

function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <h1>Sistema de Análisis de Plagio (React + TS)</h1>
        <Routes>
          {/* Rutas Públicas */}
          <Route path="/login" element={<LoginPage />} />
          
          {/* Rutas Protegidas (Simulación por ahora) */}
          <Route path="/" element={<DocumentosPage />} />
          <Route path="/reporte/:id" element={<ReportePage />} />
          
          {/* Rutas de error o no encontradas */}
          <Route path="*" element={<h2>404 - Página no encontrada</h2>} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;