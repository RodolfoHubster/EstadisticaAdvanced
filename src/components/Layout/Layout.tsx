/**
 * Layout principal: encabezado institucional, navegación superior fija y
 * contenedor central. Incluye el enlace para saltar al contenido, la ayuda,
 * la bienvenida de la primera visita y el encabezado de la versión impresa.
 */
import { Suspense, useEffect, useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { Bienvenida } from '../Ayuda/Bienvenida';
import { bienvenidaVista } from '../Ayuda/registroBienvenida';
import { DialogoAyuda } from '../Ayuda/DialogoAyuda';
import { Icono } from '../Iconos/Icono';
import { Header } from '../Header/Header';
import { NavegacionPrincipal } from '../Header/NavegacionPrincipal';
import { EstadoCarga } from './EstadoCarga';
import { LimiteErrores } from './LimiteErrores';

function PiePagina() {
  return (
    <footer className="no-imprimir border-t border-borde/70 bg-superficie">
      <div className="mx-auto flex max-w-contenido flex-col gap-3 px-4 py-6 text-xs text-tinta-secundaria sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <div>
          <p>
            <span className="font-semibold text-uabc-verde">Universidad Autónoma de Baja California</span> · Facultad de
            Ciencias de la Ingeniería y Tecnología, Valle de las Palmas
          </p>
          <p className="mt-1">Desarrollado por Rodolfo Huitrón Leyva</p>
        </div>
        <Link to="/admin" className="inline-flex items-center gap-1.5 font-medium hover:text-uabc-verde">
          <Icono nombre="candado" className="h-3.5 w-3.5" />
          Acceso docente
        </Link>
      </div>
    </footer>
  );
}

function datosImpresion() {
  return {
    fecha: new Date().toLocaleDateString('es-MX', { day: 'numeric', month: 'long', year: 'numeric' }),
    direccion: window.location.href,
  };
}

/** Encabezado que solo aparece al imprimir o guardar como PDF. */
function EncabezadoImpresion() {
  const [datos, setDatos] = useState(datosImpresion);
  // Se actualizan justo antes de imprimir para reflejar la fecha y la página actuales.
  useEffect(() => {
    const actualizar = () => setDatos(datosImpresion());
    window.addEventListener('beforeprint', actualizar);
    return () => window.removeEventListener('beforeprint', actualizar);
  }, []);
  const { fecha, direccion } = datos;
  return (
    <div className="solo-impresion mb-6 border-b-2 border-uabc-dorado pb-3">
      <p className="font-display text-base font-semibold text-uabc-verde">
        Estadística Avanzada · Universidad Autónoma de Baja California
      </p>
      <p className="mt-0.5 text-xs text-tinta-secundaria">
        Sistema de Apoyo Digital · Documento generado el {fecha} · {direccion}
      </p>
    </div>
  );
}

export function Layout() {
  const { pathname } = useLocation();
  const [ayudaAbierta, setAyudaAbierta] = useState(false);
  const [bienvenidaAbierta, setBienvenidaAbierta] = useState(() => !pathname.startsWith('/admin') && !bienvenidaVista());

  // Cada cambio de ruta inicia en la parte superior de la página.
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [pathname]);

  return (
    <div className="flex min-h-screen flex-col">
      <a href="#contenido" className="salto-contenido" onClick={(evento) => {
        // HashRouter usa el fragmento de la URL para las rutas; se mueve el foco sin cambiar la ruta.
        evento.preventDefault();
        document.getElementById('contenido')?.focus();
      }}>
        Saltar al contenido
      </a>
      <div className="no-imprimir">
        <Header />
      </div>
      <NavegacionPrincipal onAyuda={() => setAyudaAbierta(true)} />
      <main id="contenido" tabIndex={-1} className="relative flex-1 focus:outline-none">
        <div
          aria-hidden="true"
          className="papel-milimetrado no-imprimir pointer-events-none absolute inset-x-0 top-0 h-80 [mask-image:linear-gradient(to_bottom,black,transparent)]"
        />
        <div className="relative mx-auto max-w-contenido px-4 py-8 sm:px-6 lg:px-8 lg:py-10 print:p-0">
          <EncabezadoImpresion key={pathname} />
          <LimiteErrores clave={pathname}>
            <Suspense fallback={<EstadoCarga />}>
              <Outlet />
            </Suspense>
          </LimiteErrores>
        </div>
      </main>
      <PiePagina />

      <DialogoAyuda
        abierto={ayudaAbierta}
        onCerrar={() => setAyudaAbierta(false)}
        onBienvenida={() => {
          setAyudaAbierta(false);
          setBienvenidaAbierta(true);
        }}
      />
      <Bienvenida abierta={bienvenidaAbierta} onCerrar={() => setBienvenidaAbierta(false)} />
    </div>
  );
}
