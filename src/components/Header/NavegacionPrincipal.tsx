/**
 * Panel de navegación superior. Permanece fijo al desplazarse para facilitar
 * el cambio entre módulos durante sesiones largas de estudio. A la derecha
 * reúne las preferencias de visualización y la ayuda.
 */
import { NavLink } from 'react-router-dom';
import { ETIQUETA_TAMANO, usePreferencias } from '../../hooks/usePreferencias';
import { cx } from '../../utils/clases';
import { Icono, type NombreIcono } from '../Iconos/Icono';

const ENLACES: { ruta: string; etiqueta: string; icono: NombreIcono; exacta?: boolean }[] = [
  { ruta: '/', etiqueta: 'Inicio', icono: 'inicio', exacta: true },
  { ruta: '/glosario', etiqueta: 'Glosario', icono: 'libro' },
  { ruta: '/formulario', etiqueta: 'Formulario', icono: 'formula' },
  { ruta: '/calculadoras', etiqueta: 'Calculadoras', icono: 'calculadora' },
  { ruta: '/ejemplos', etiqueta: 'Ejemplos', icono: 'pizarra' },
  { ruta: '/material', etiqueta: 'Material', icono: 'capas' },
  { ruta: '/bibliografia', etiqueta: 'Bibliografía', icono: 'biblioteca' },
  { ruta: '/tablas', etiqueta: 'Tablas', icono: 'tabla' },
];

export function NavegacionPrincipal({ onAyuda }: { onAyuda: () => void }) {
  const { tema, tamano, alternarTema, cambiarTamano } = usePreferencias();
  const etiquetaTema = tema === 'oscuro' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro';

  return (
    <nav
      aria-label="Navegación principal"
      className="no-imprimir sticky top-0 z-30 border-b border-borde/70 bg-superficie/90 shadow-[0_1px_0_rgba(0,0,0,0.02)] backdrop-blur-md"
    >
      <div className="mx-auto flex h-[var(--altura-nav)] max-w-contenido items-center gap-2 px-4 sm:px-6 lg:px-8">
        <div className="sin-barra -my-2 flex min-w-0 flex-1 items-center gap-1 overflow-x-auto py-2">
          {ENLACES.map((enlace) => (
            <NavLink
              key={enlace.ruta}
              to={enlace.ruta}
              end={enlace.exacta}
              className={({ isActive }) =>
                cx(
                  'inline-flex shrink-0 items-center gap-2 rounded-lg px-3.5 py-2 text-sm transition-colors',
                  isActive
                    ? 'bg-uabc-dorado font-semibold text-sobre-dorado shadow-sm'
                    : 'font-medium text-tinta-secundaria hover:bg-uabc-verde-tenue hover:text-uabc-verde',
                )
              }
            >
              <Icono nombre={enlace.icono} className="h-4 w-4" />
              {enlace.etiqueta}
            </NavLink>
          ))}
        </div>

        <div className="flex shrink-0 items-center gap-0.5 border-l border-borde/60 pl-2">
          <button type="button" onClick={alternarTema} className="boton-icono" aria-label={etiquetaTema} title={etiquetaTema}>
            <Icono nombre={tema === 'oscuro' ? 'sol' : 'luna'} className="h-[18px] w-[18px]" />
          </button>
          <button
            type="button"
            onClick={cambiarTamano}
            className={cx('boton-icono', tamano !== 'normal' && 'bg-uabc-verde-tenue text-uabc-verde')}
            aria-label={`Tamaño de letra: ${ETIQUETA_TAMANO[tamano]}. Pulse para cambiarlo`}
            title={`Tamaño de letra: ${ETIQUETA_TAMANO[tamano]}`}
          >
            <Icono nombre="letra" className="h-[18px] w-[18px]" />
          </button>
          <button type="button" onClick={onAyuda} className="boton-icono" aria-label="Ayuda de esta sección" title="Ayuda">
            <Icono nombre="ayuda" className="h-[18px] w-[18px]" />
          </button>
        </div>
      </div>
    </nav>
  );
}
