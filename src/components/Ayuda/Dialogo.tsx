/**
 * Ventana modal accesible basada en el elemento nativo <dialog>: atrapa el foco,
 * se cierra con Esc o al pulsar fuera del contenido y devuelve el foco al cerrar.
 */
import { useEffect, useId, useRef, type ReactNode } from 'react';
import { Icono } from '../Iconos/Icono';

interface DialogoProps {
  abierto: boolean;
  onCerrar: () => void;
  titulo: ReactNode;
  etiqueta?: string;
  pie?: ReactNode;
  children: ReactNode;
}

export function Dialogo({ abierto, onCerrar, titulo, etiqueta, pie, children }: DialogoProps) {
  const referencia = useRef<HTMLDialogElement>(null);
  const idTitulo = useId();

  useEffect(() => {
    const dialogo = referencia.current;
    if (!dialogo) return;
    if (abierto && !dialogo.open) dialogo.showModal();
    else if (!abierto && dialogo.open) dialogo.close();
  }, [abierto]);

  return (
    <dialog
      ref={referencia}
      aria-labelledby={idTitulo}
      onClose={onCerrar}
      onClick={(evento) => {
        // Un clic directo sobre el elemento <dialog> corresponde al fondo oscurecido.
        if (evento.target === referencia.current) onCerrar();
      }}
      className="no-imprimir m-auto max-h-[min(86vh,780px)] w-[min(660px,calc(100vw-2rem))] overflow-hidden rounded-contenedor bg-superficie p-0 text-tinta shadow-profunda backdrop:bg-black/55"
    >
      <div className="flex max-h-[min(86vh,780px)] flex-col">
        <header className="flex items-start justify-between gap-4 border-b border-borde/50 px-6 py-4">
          <div className="min-w-0">
            {etiqueta && <p className="etiqueta-seccion">{etiqueta}</p>}
            <h2 id={idTitulo} className="mt-1 text-xl font-semibold leading-snug text-uabc-verde-noche">
              {titulo}
            </h2>
          </div>
          <button type="button" onClick={onCerrar} className="boton-icono -mr-2" aria-label="Cerrar ventana">
            <Icono nombre="cerrar" className="h-5 w-5" />
          </button>
        </header>
        <div className="overflow-y-auto px-6 py-5">{children}</div>
        {pie && <footer className="border-t border-borde/50 px-6 py-4">{pie}</footer>}
      </div>
    </dialog>
  );
}
