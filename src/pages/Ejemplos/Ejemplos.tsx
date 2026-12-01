/**
 * Ejemplos resueltos: los que publica el docente y los ejemplos de referencia de
 * cada calculadora. Cualquiera puede abrirse en su calculadora con los datos cargados.
 */
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Icono } from '../../components/Iconos/Icono';
import { SelectorUnidad } from '../../components/Inputs/SelectorUnidad';
import { EncabezadoPagina } from '../../components/Layout/EncabezadoPagina';
import type { EjemploDocente } from '../../data/contenidoDocente';
import { UNIDADES, type NumeroUnidad } from '../../data/temario';
import { useFiltroUnidad } from '../../hooks/useFiltroUnidad';
import { CALCULADORAS, obtenerCalculadora } from '../Calculadoras/definiciones';

/** Ejemplos precargados de las calculadoras, con referencia bibliográfica. */
const EJEMPLOS_REFERENCIA: EjemploDocente[] = CALCULADORAS.map((calculadora) => ({
  id: `referencia-${calculadora.id}`,
  titulo: calculadora.titulo,
  unidad: calculadora.unidad,
  seccion: calculadora.seccion,
  enunciado: calculadora.ejemplo.descripcion,
  solucion: '',
  calculadora: calculadora.id,
  valores: calculadora.ejemplo.valores,
}));

function TarjetaEjemplo({ ejemplo, delDocente }: { ejemplo: EjemploDocente; delDocente: boolean }) {
  const navegar = useNavigate();
  const [solucionVisible, setSolucionVisible] = useState(false);
  const calculadora = obtenerCalculadora(ejemplo.calculadora);
  const unidad = UNIDADES.find((u) => u.numero === ejemplo.unidad);

  return (
    <article className="flex flex-col rounded-tarjeta bg-superficie shadow-tarjeta ring-1 ring-black/[0.035]">
      <div className="flex-1 px-5 pb-4 pt-4">
        <div className="flex items-center gap-2">
          <span className="rounded-md bg-uabc-verde-tenue px-2 py-0.5 font-mono text-[11px] font-semibold text-uabc-verde">
            Unidad {unidad?.romano}
            {ejemplo.seccion && ` · §${ejemplo.seccion}`}
          </span>
          {delDocente && (
            <span className="rounded-md bg-uabc-dorado-tenue px-2 py-0.5 text-[11px] font-medium text-uabc-dorado-oscuro">Notas de clase</span>
          )}
        </div>
        <h3 className="mt-2.5 text-[15px] font-semibold leading-snug text-uabc-verde-noche">{ejemplo.titulo}</h3>
        {ejemplo.enunciado && (
          <p className="mt-1.5 whitespace-pre-line text-sm leading-relaxed text-tinta-secundaria">{ejemplo.enunciado}</p>
        )}
        {solucionVisible && ejemplo.solucion && (
          <div className="mt-3 rounded-lg bg-fondo/70 px-3.5 py-3">
            <p className="etiqueta-seccion mb-1">Solución</p>
            <p className="whitespace-pre-line text-sm leading-relaxed text-tinta">{ejemplo.solucion}</p>
          </div>
        )}
      </div>
      {(ejemplo.solucion || calculadora) && (
        <div className="flex flex-wrap items-center gap-2 border-t border-fondo px-4 py-2.5">
          {ejemplo.solucion && (
            <button type="button" onClick={() => setSolucionVisible((v) => !v)} className="boton-texto text-[13px]">
              <Icono nombre="chevronAbajo" className={solucionVisible ? 'h-3.5 w-3.5 rotate-180' : 'h-3.5 w-3.5'} />
              {solucionVisible ? 'Ocultar solución' : 'Ver solución'}
            </button>
          )}
          {calculadora && (
            <button
              type="button"
              onClick={() => navegar(`/calculadoras/${calculadora.id}`, { state: { valores: ejemplo.valores, titulo: ejemplo.titulo } })}
              className="boton-texto ml-auto text-[13px]"
            >
              Resolver en la calculadora
              <Icono nombre="flechaDerecha" className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      )}
    </article>
  );
}

function filtrar(ejemplos: EjemploDocente[], unidad: NumeroUnidad | null): EjemploDocente[] {
  return ejemplos
    .filter((e) => !unidad || e.unidad === unidad)
    .sort((a, b) => a.unidad - b.unidad || a.seccion.localeCompare(b.seccion, 'es', { numeric: true }));
}

export default function Ejemplos() {
  const [unidad, setUnidad] = useFiltroUnidad();
  const [delDocente, setDelDocente] = useState<EjemploDocente[]>([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    let vigente = true;
    import('../../services/firestoreService')
      .then(({ obtenerEjemplos }) => obtenerEjemplos())
      .then((respuesta) => vigente && setDelDocente(respuesta.elementos))
      .finally(() => vigente && setCargando(false));
    return () => {
      vigente = false;
    };
  }, []);

  const docente = filtrar(delDocente, unidad);
  const referencia = filtrar(EJEMPLOS_REFERENCIA, unidad);

  return (
    <>
      <EncabezadoPagina
        etiqueta="Práctica"
        titulo="Ejemplos resueltos"
        descripcion={<p>Ejemplos de las notas de clase y de los libros de texto. Ábralos en la calculadora con los datos ya capturados.</p>}
      />
      <SelectorUnidad valor={unidad} onCambio={setUnidad} />

      <section className="mt-8">
        <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-uabc-verde-noche">
          <Icono nombre="pizarra" className="h-5 w-5 text-uabc-verde" />
          Ejemplos de clase
        </h2>
        {cargando ? (
          <p className="text-sm text-tinta-secundaria">Cargando ejemplos…</p>
        ) : docente.length === 0 ? (
          <p className="rounded-tarjeta border border-dashed border-borde bg-superficie/60 px-5 py-6 text-sm text-tinta-secundaria">
            Aún no hay ejemplos publicados{unidad ? ' para esta unidad' : ''}.
          </p>
        ) : (
          <div className="grid items-start gap-4 md:grid-cols-2 xl:grid-cols-3">
            {docente.map((ejemplo) => (
              <TarjetaEjemplo key={ejemplo.id} ejemplo={ejemplo} delDocente />
            ))}
          </div>
        )}
      </section>

      <section className="mt-10">
        <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-uabc-verde-noche">
          <Icono nombre="libro" className="h-5 w-5 text-uabc-verde" />
          Ejemplos de referencia
        </h2>
        <div className="grid items-start gap-4 md:grid-cols-2 xl:grid-cols-3">
          {referencia.map((ejemplo) => (
            <TarjetaEjemplo key={ejemplo.id} ejemplo={ejemplo} delDocente={false} />
          ))}
        </div>
      </section>
    </>
  );
}
