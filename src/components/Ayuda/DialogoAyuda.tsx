/**
 * Ayuda contextual (botón "?"): explica la sección actual, los controles generales
 * y cómo leer los resultados de las calculadoras.
 */
import { useLocation } from 'react-router-dom';
import { Icono } from '../Iconos/Icono';
import { CONTROLES, LECTURA_RESULTADOS, ayudaDeRuta } from './contenidoAyuda';
import { Dialogo } from './Dialogo';

interface DialogoAyudaProps {
  abierto: boolean;
  onCerrar: () => void;
  onBienvenida: () => void;
}

export function DialogoAyuda({ abierto, onCerrar, onBienvenida }: DialogoAyudaProps) {
  const { pathname } = useLocation();
  const seccion = ayudaDeRuta(pathname);
  const enCalculadora = pathname.startsWith('/calculadoras/');

  return (
    <Dialogo
      abierto={abierto}
      onCerrar={onCerrar}
      etiqueta="Ayuda"
      titulo={seccion.titulo}
      pie={
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button type="button" onClick={onBienvenida} className="boton-texto -ml-2 text-[13px]">
            <Icono nombre="info" className="h-4 w-4" />
            Ver la bienvenida
          </button>
          <button type="button" onClick={onCerrar} className="boton-primario">
            Entendido
          </button>
        </div>
      }
    >
      <div className="flex items-start gap-3.5">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-uabc-verde-tenue text-uabc-verde">
          <Icono nombre={seccion.icono} className="h-5 w-5" />
        </span>
        <div>
          <p className="text-[15px] leading-relaxed text-tinta">{seccion.descripcion}</p>
          <ul className="mt-3 space-y-2">
            {seccion.puntos.map((punto) => (
              <li key={punto} className="flex gap-2.5 text-sm leading-relaxed text-tinta-secundaria">
                <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-uabc-dorado" />
                {punto}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {enCalculadora && (
        <section className="mt-6">
          <h3 className="etiqueta-seccion mb-2.5">Cómo leer el resultado</h3>
          <dl className="divide-y divide-borde/40 rounded-tarjeta bg-fondo/70 px-4">
            {LECTURA_RESULTADOS.map(({ termino, descripcion }) => (
              <div key={termino} className="grid gap-1 py-2.5 sm:grid-cols-[10rem_1fr] sm:gap-4">
                <dt className="text-sm font-semibold text-uabc-verde-noche">{termino}</dt>
                <dd className="text-sm leading-relaxed text-tinta-secundaria">{descripcion}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      <section className="mt-6">
        <h3 className="etiqueta-seccion mb-2.5">Controles de la barra</h3>
        <ul className="grid gap-2.5 sm:grid-cols-2">
          {CONTROLES.map((control) => (
            <li key={control.nombre} className="flex gap-3 rounded-lg border border-borde/50 px-3 py-2.5">
              <Icono nombre={control.icono} className="mt-0.5 h-4 w-4 shrink-0 text-uabc-verde" />
              <div>
                <p className="text-sm font-semibold text-tinta">{control.nombre}</p>
                <p className="mt-0.5 text-xs leading-relaxed text-tinta-secundaria">{control.descripcion}</p>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-xs leading-relaxed text-tinta-secundaria">
          Todo el sistema se puede recorrer con el teclado: Tab avanza entre controles, Enter los activa y Esc cierra las
          ventanas.
        </p>
      </section>
    </Dialogo>
  );
}
