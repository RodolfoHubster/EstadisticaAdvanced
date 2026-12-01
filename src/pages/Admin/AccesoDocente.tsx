/** Acceso del docente: únicamente con la cuenta institucional de Google (@uabc.edu.mx). */
import { useState } from 'react';
import { Emblema } from '../../components/Header/Emblema';
import { DOMINIO_INSTITUCIONAL, iniciarSesionConGoogle, mensajeErrorAutenticacion } from '../../services/authService';

/** Logotipo de Google con sus colores oficiales, requerido por las pautas de marca del botón. */
function LogotipoGoogle() {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className="h-5 w-5 shrink-0">
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
      <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
    </svg>
  );
}

export function AccesoDocente() {
  const [ocupado, setOcupado] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const ingresar = async () => {
    setOcupado(true);
    setError(null);
    try {
      await iniciarSesionConGoogle();
    } catch (causa) {
      setError(mensajeErrorAutenticacion(causa));
    } finally {
      setOcupado(false);
    }
  };

  return (
    <div className="mx-auto max-w-md py-6">
      <div className="overflow-hidden rounded-contenedor bg-superficie shadow-profunda ring-1 ring-black/5">
        <div className="relative bg-marca px-7 py-6 text-white">
          <div aria-hidden="true" className="papel-milimetrado-claro absolute inset-0" />
          <div className="relative flex items-center gap-3.5">
            <Emblema className="h-11 w-11" />
            <div>
              <p className="font-mono text-[11px] uppercase tracking-etiqueta text-uabc-dorado">Área docente</p>
              <h1 className="text-lg font-semibold">Iniciar sesión</h1>
            </div>
          </div>
        </div>
        <div className="space-y-4 border-t-encabezado border-uabc-dorado px-7 py-6">
          <p className="text-sm leading-relaxed text-tinta-secundaria">
            Ingrese con su cuenta institucional de Google. Solo se admiten correos{' '}
            <span className="font-mono font-medium text-tinta">@{DOMINIO_INSTITUCIONAL}</span> registrados como docentes.
          </p>
          {error && (
            <p role="alert" className="rounded-lg bg-estado-error/[0.06] px-3 py-2 text-sm text-estado-error">
              {error}
            </p>
          )}
          <button
            type="button"
            onClick={ingresar}
            disabled={ocupado}
            className="flex w-full items-center justify-center gap-3 rounded-tarjeta border border-borde bg-white px-4 py-2.5 text-sm font-medium text-[#1f1f1f] shadow-sm transition-colors hover:bg-[#f7f8f8] disabled:opacity-60"
          >
            <LogotipoGoogle />
            {ocupado ? 'Abriendo Google…' : 'Continuar con Google UABC'}
          </button>
        </div>
      </div>
      <p className="mt-4 text-center text-xs text-tinta-secundaria">Acceso exclusivo para docentes de la materia.</p>
    </div>
  );
}
