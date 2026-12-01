/**
 * Enrutamiento de la aplicación. Se usa HashRouter para que el sitio estático
 * funcione en GitHub Pages y en el servidor de la Facultad sin reglas de reescritura.
 * Cada página se carga bajo demanda para reducir el tiempo de carga inicial.
 */
import { lazy } from 'react';
import { HashRouter, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout/Layout';

const Dashboard = lazy(() => import('./pages/Dashboard/Dashboard'));
const Glosario = lazy(() => import('./pages/Glosario/Glosario'));
const Formulario = lazy(() => import('./pages/Formulario/Formulario'));
const Calculadoras = lazy(() => import('./pages/Calculadoras/Calculadoras'));
const CalculadoraView = lazy(() => import('./pages/Calculadoras/CalculadoraView'));
const Tablas = lazy(() => import('./pages/Tablas/Tablas'));
const Ejemplos = lazy(() => import('./pages/Ejemplos/Ejemplos'));
const Bibliografia = lazy(() => import('./pages/Bibliografia/Bibliografia'));
const Material = lazy(() => import('./pages/Material/Material'));
const Admin = lazy(() => import('./pages/Admin/Admin'));
const NoEncontrado = lazy(() => import('./pages/NoEncontrado'));

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="glosario" element={<Glosario />} />
          <Route path="formulario" element={<Formulario />} />
          <Route path="calculadoras" element={<Calculadoras />} />
          <Route path="calculadoras/:calculadoraId" element={<CalculadoraView />} />
          <Route path="tablas" element={<Tablas />} />
          <Route path="ejemplos" element={<Ejemplos />} />
          <Route path="bibliografia" element={<Bibliografia />} />
          <Route path="material" element={<Material />} />
          <Route path="admin" element={<Admin />} />
          <Route path="*" element={<NoEncontrado />} />
        </Route>
      </Routes>
    </HashRouter>
  );
}
