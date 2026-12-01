/**
 * Procedimiento paso a paso de un resultado: fórmula, sustitución y valor de cada etapa.
 * Se puede contraer en pantalla; en la versión impresa siempre aparece completo.
 */
import { useId, useState } from 'react';
import { cx } from '../../utils/clases';
import { Icono } from '../Iconos/Icono';
import { Formula } from './Formula';
import type { PasoProcedimiento } from './tipos';

export function ProcedimientoPasos({ pasos }: { pasos: PasoProcedimiento[] }) {
  const [abierto, setAbierto] = useState(true);
  const idContenido = useId();
  if (pasos.length === 0) return null;

  return (
    <section className="rounded-tarjeta border border-fondo">
      <h3>
        <button
          type="button"
          aria-expanded={abierto}
          aria-controls={idContenido}
          onClick={() => setAbierto((valor) => !valor)}
          className="flex w-full items-center gap-2 rounded-tarjeta px-4 py-3 text-left text-sm font-semibold text-uabc-verde-noche hover:bg-fondo/60"
        >
          <span aria-hidden="true" className="h-3.5 w-1 rounded-full bg-uabc-dorado" />
          Procedimiento paso a paso
          <span className="ml-1 rounded-md bg-uabc-verde-tenue px-1.5 py-0.5 font-mono text-[11px] font-medium text-uabc-verde">
            {pasos.length} pasos
          </span>
          <Icono
            nombre="chevronAbajo"
            className={cx('no-imprimir ml-auto h-4 w-4 text-tinta-secundaria transition-transform', abierto && 'rotate-180')}
          />
        </button>
      </h3>
      <ol id={idContenido} className={cx('space-y-0 px-4 pb-4 print:block', !abierto && 'hidden')}>
        {pasos.map((paso, i) => (
          <li key={`${i}-${paso.titulo}`} className="relative flex gap-3.5 pb-4 break-inside-avoid last:pb-0">
            {i < pasos.length - 1 && (
              <span aria-hidden="true" className="absolute bottom-0 left-[13px] top-8 w-px bg-borde/60" />
            )}
            <span className="relative grid h-7 w-7 shrink-0 place-items-center rounded-full bg-marca font-mono text-xs font-semibold text-white">
              {i + 1}
            </span>
            <div className="min-w-0 flex-1 pt-0.5">
              <p className="text-sm font-semibold text-tinta">{paso.titulo}</p>
              {paso.expresiones && paso.expresiones.length > 0 && (
                <div className="mt-1.5 overflow-x-auto rounded-lg bg-fondo/70 px-3 py-2">
                  {paso.expresiones.map((expresion, j) => (
                    <Formula
                      key={j}
                      expresion={expresion}
                      bloque
                      className={cx(
                        'text-[13.5px] leading-relaxed',
                        // La primera línea se destaca solo cuando es una fórmula general seguida de su sustitución.
                        j === 0 && paso.expresiones?.[1]?.startsWith('= ') ? 'text-uabc-verde' : 'text-tinta',
                        expresion.startsWith('= ') && 'pl-4',
                      )}
                    />
                  ))}
                </div>
              )}
              {paso.texto && <p className="mt-1.5 text-[13px] leading-relaxed text-tinta-secundaria">{paso.texto}</p>}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
