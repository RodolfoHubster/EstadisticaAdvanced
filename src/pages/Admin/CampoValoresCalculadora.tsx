/**
 * Selección de la calculadora asociada a un ejemplo y captura de sus datos,
 * con verificación inmediata del resultado.
 */
import { useState } from 'react';
import { Icono } from '../../components/Iconos/Icono';
import { textoPrincipal } from '../../components/MathResults/textoResultado';
import { UNIDADES } from '../../data/temario';
import { crearFormateador } from '../../utils/formato';
import { CampoCalculadora } from '../Calculadoras/CampoCalculadora';
import { calculadorasDeUnidad, obtenerCalculadora } from '../Calculadoras/definiciones';
import type { ValoresFormulario } from '../Calculadoras/definiciones/tipos';

interface CampoValoresCalculadoraProps {
  etiqueta: string;
  ayuda?: string;
  calculadoraId: string;
  valoresJson: string;
  onCambio: (calculadoraId: string, valoresJson: string) => void;
}

function leerValores(json: string): ValoresFormulario {
  try {
    const datos: unknown = JSON.parse(json || '{}');
    return datos && typeof datos === 'object' ? (datos as ValoresFormulario) : {};
  } catch {
    return {};
  }
}

export function CampoValoresCalculadora({ etiqueta, ayuda, calculadoraId, valoresJson, onCambio }: CampoValoresCalculadoraProps) {
  const definicion = obtenerCalculadora(calculadoraId);
  const valores = definicion ? { ...definicion.valoresIniciales, ...leerValores(valoresJson) } : {};
  const [verificacion, setVerificacion] = useState<{ correcta: boolean; texto: string } | null>(null);

  const cambiarCalculadora = (id: string) => {
    const nueva = obtenerCalculadora(id);
    setVerificacion(null);
    onCambio(id, JSON.stringify(nueva ? nueva.valoresIniciales : {}));
  };

  const cambiarValor = (campo: string, valor: string) => {
    setVerificacion(null);
    onCambio(calculadoraId, JSON.stringify({ ...valores, [campo]: valor }));
  };

  const verificar = () => {
    if (!definicion) return;
    try {
      const resultado = definicion.calcular(valores);
      setVerificacion({ correcta: true, texto: `${resultado.etiqueta}: ${textoPrincipal(resultado.principal, crearFormateador(4))}` });
    } catch (error) {
      setVerificacion({ correcta: false, texto: error instanceof Error ? error.message : 'Los datos no son válidos.' });
    }
  };

  return (
    <div className="rounded-tarjeta border border-borde/70 p-4">
      <label htmlFor="admin-calculadora" className="mb-1.5 block text-sm font-medium text-tinta">
        {etiqueta}
      </label>
      <select
        id="admin-calculadora"
        value={calculadoraId}
        onChange={(evento) => cambiarCalculadora(evento.target.value)}
        className="campo-base font-sans text-sm"
      >
        <option value="">Sin calculadora</option>
        {UNIDADES.map((unidad) => (
          <optgroup key={unidad.numero} label={`Unidad ${unidad.romano}`}>
            {calculadorasDeUnidad(unidad.numero).map((calculadora) => (
              <option key={calculadora.id} value={calculadora.id}>
                §{calculadora.seccion} {calculadora.titulo}
              </option>
            ))}
          </optgroup>
        ))}
      </select>
      {ayuda && <p className="mt-1.5 text-xs text-tinta-secundaria">{ayuda}</p>}

      {definicion && (
        <>
          <div className="mt-4 grid grid-cols-1 gap-x-4 gap-y-4 sm:grid-cols-2">
            {definicion.campos
              .filter((campo) => campo.tipo !== 'separador' && (!campo.visibleSi || campo.visibleSi(valores)))
              .map((campo) =>
                campo.tipo === 'separador' ? null : (
                  <div key={campo.id} className={campo.ancho === 'medio' ? 'flex flex-col justify-end' : 'sm:col-span-2'}>
                    <CampoCalculadora campo={campo} valores={valores} onCambio={cambiarValor} prefijoId="admin-" />
                  </div>
                ),
              )}
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <button type="button" className="boton-secundario px-3 py-1.5 text-[13px]" onClick={verificar}>
              <Icono nombre="calculadora" className="h-4 w-4" />
              Verificar resultado
            </button>
            <button
              type="button"
              className="boton-texto text-[13px]"
              onClick={() => onCambio(calculadoraId, JSON.stringify({ ...definicion.valoresIniciales, ...definicion.ejemplo.valores }))}
            >
              <Icono nombre="matraz" className="h-4 w-4" />
              Usar el ejemplo de la calculadora
            </button>
          </div>
          {verificacion && (
            <p
              className={
                verificacion.correcta
                  ? 'mt-3 rounded-lg bg-uabc-verde-tenue px-3 py-2 font-mono text-[13px] text-uabc-verde'
                  : 'mt-3 rounded-lg bg-estado-error/[0.06] px-3 py-2 text-[13px] text-estado-error'
              }
            >
              {verificacion.texto}
            </p>
          )}
        </>
      )}
    </div>
  );
}
