/**
 * Glosario con dos vistas: términos (compactos y desplegables) y simbología.
 * Los datos provienen de Firestore y, en su ausencia, del catálogo local.
 */
import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Icono } from '../../components/Iconos/Icono';
import { CampoBusqueda } from '../../components/Inputs/CampoBusqueda';
import { SelectorUnidad } from '../../components/Inputs/SelectorUnidad';
import { EncabezadoPagina } from '../../components/Layout/EncabezadoPagina';
import { Formula } from '../../components/MathResults/Formula';
import { GLOSARIO_LOCAL, type TerminoGlosario } from '../../data/glosario';
import { SIMBOLOGIA_LOCAL, type Simbolo } from '../../data/simbologia';
import { UNIDADES, type NumeroUnidad } from '../../data/temario';
import { useFiltroUnidad } from '../../hooks/useFiltroUnidad';
import { cx } from '../../utils/clases';
import { normalizar } from '../../utils/texto';

type Vista = 'terminos' | 'simbologia';

function Resaltado({ texto, consulta }: { texto: string; consulta: string }) {
  if (!consulta) return <>{texto}</>;
  const inicio = normalizar(texto).indexOf(normalizar(consulta));
  if (inicio < 0) return <>{texto}</>;
  const fin = inicio + consulta.length;
  return (
    <>
      {texto.slice(0, inicio)}
      <mark className="rounded-sm bg-uabc-dorado/35 px-0.5 text-inherit">{texto.slice(inicio, fin)}</mark>
      {texto.slice(fin)}
    </>
  );
}

function TarjetaTermino({
  termino,
  consulta,
  abierto,
  onAlternar,
}: {
  termino: TerminoGlosario;
  consulta: string;
  abierto: boolean;
  onAlternar: () => void;
}) {
  const unidad = UNIDADES.find((u) => u.numero === termino.unidad);
  const idDetalle = `detalle-${termino.id}`;
  return (
    <article className="relative overflow-hidden rounded-tarjeta bg-superficie shadow-tarjeta ring-1 ring-black/[0.035]">
      <span aria-hidden="true" className={cx('absolute inset-y-0 left-0 w-1', abierto ? 'bg-marca' : 'bg-uabc-dorado')} />
      <button
        type="button"
        onClick={onAlternar}
        aria-expanded={abierto}
        aria-controls={idDetalle}
        className="flex w-full items-start gap-3 py-3.5 pl-5 pr-4 text-left transition-colors hover:bg-fondo/50"
      >
        <span className="min-w-0 flex-1">
          <span className="block font-display text-[15px] font-semibold text-uabc-verde">
            <Resaltado texto={termino.termino} consulta={consulta} />
          </span>
          <span className="mt-0.5 block text-sm text-tinta-secundaria">{termino.resumen}</span>
        </span>
        {termino.simbolo && (
          <span className="mt-0.5 shrink-0 rounded-md bg-fondo px-2 py-0.5 text-[13px] text-uabc-verde-noche">
            <Formula expresion={termino.simbolo} />
          </span>
        )}
        <Icono
          nombre="chevronAbajo"
          className={cx('mt-1 h-4 w-4 shrink-0 text-tinta-secundaria transition-transform', abierto && 'rotate-180 text-uabc-verde')}
        />
      </button>
      {abierto && (
        <div id={idDetalle} className="border-t border-fondo pb-4 pl-5 pr-4 pt-3">
          <p className="text-sm leading-relaxed text-tinta">{termino.definicion}</p>
          {termino.simbologia && termino.simbologia.length > 0 && (
            <dl className="mt-3 space-y-1.5 rounded-lg bg-fondo/70 px-3 py-2.5">
              <p className="etiqueta-seccion mb-1">Simbología</p>
              {termino.simbologia.map((entrada) => (
                <div key={entrada.simbolo} className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5 text-sm">
                  <dt className="font-mono font-medium text-uabc-verde">
                    <Formula expresion={entrada.simbolo} />
                  </dt>
                  <dd className="text-tinta-secundaria">{entrada.significado}</dd>
                </div>
              ))}
            </dl>
          )}
          <p className="mt-2.5 font-mono text-[11px] text-tinta-secundaria">
            §{termino.seccion} · Unidad {unidad?.romano}
          </p>
        </div>
      )}
    </article>
  );
}

function FilaSimbolo({ simbolo, consulta }: { simbolo: Simbolo; consulta: string }) {
  return (
    <div className="flex items-start gap-4 rounded-tarjeta bg-superficie px-4 py-3 shadow-tarjeta ring-1 ring-black/[0.035]">
      <span className="grid min-h-[2.75rem] min-w-[3.5rem] shrink-0 place-items-center rounded-lg bg-uabc-verde-tenue px-2 text-lg text-uabc-verde">
        <Formula expresion={simbolo.simbolo} />
      </span>
      <div className="min-w-0">
        <p className="text-sm font-semibold text-uabc-verde-noche">
          <Resaltado texto={simbolo.nombre} consulta={consulta} />
          {simbolo.lectura && <span className="ml-2 font-normal italic text-tinta-secundaria">se lee «{simbolo.lectura}»</span>}
        </p>
        <p className="mt-0.5 text-sm leading-relaxed text-tinta-secundaria">{simbolo.significado}</p>
      </div>
    </div>
  );
}

function contarPorUnidad<T extends { unidad: NumeroUnidad }>(elementos: T[]): Partial<Record<NumeroUnidad, number>> {
  const conteo: Partial<Record<NumeroUnidad, number>> = {};
  for (const elemento of elementos) conteo[elemento.unidad] = (conteo[elemento.unidad] ?? 0) + 1;
  return conteo;
}

export default function Glosario() {
  const [parametros, setParametros] = useSearchParams();
  const vista: Vista = parametros.get('vista') === 'simbologia' ? 'simbologia' : 'terminos';
  const [unidad, setUnidad] = useFiltroUnidad();
  const [consulta, setConsulta] = useState('');
  const [terminos, setTerminos] = useState<TerminoGlosario[]>(GLOSARIO_LOCAL);
  const [simbolos, setSimbolos] = useState<Simbolo[]>(SIMBOLOGIA_LOCAL);
  const [abiertos, setAbiertos] = useState<Set<string>>(new Set());

  useEffect(() => {
    let vigente = true;
    import('../../services/firestoreService').then(async ({ obtenerGlosario, obtenerSimbologia }) => {
      const [glosario, simbologia] = await Promise.all([obtenerGlosario(), obtenerSimbologia()]);
      if (!vigente) return;
      setTerminos(glosario.elementos);
      setSimbolos(simbologia.elementos);
    });
    return () => {
      vigente = false;
    };
  }, []);

  const q = normalizar(consulta.trim());

  const terminosCoincidentes = useMemo(
    () =>
      terminos.filter(
        (t) => !q || normalizar(t.termino).includes(q) || normalizar(t.resumen).includes(q) || normalizar(t.definicion).includes(q),
      ),
    [terminos, q],
  );

  const simbolosCoincidentes = useMemo(
    () =>
      simbolos.filter(
        (s) => !q || normalizar(s.nombre).includes(q) || normalizar(s.significado).includes(q) || normalizar(s.simbolo).includes(q),
      ),
    [simbolos, q],
  );

  const gruposTerminos = useMemo(() => {
    const visibles = terminosCoincidentes
      .filter((t) => !unidad || t.unidad === unidad)
      .sort((a, b) => a.termino.localeCompare(b.termino, 'es'));
    const porLetra = new Map<string, TerminoGlosario[]>();
    for (const termino of visibles) {
      const letra = normalizar(termino.termino).charAt(0).toUpperCase();
      porLetra.set(letra, [...(porLetra.get(letra) ?? []), termino]);
    }
    return [...porLetra.entries()];
  }, [terminosCoincidentes, unidad]);

  const gruposSimbolos = useMemo(
    () =>
      UNIDADES.filter((u) => !unidad || u.numero === unidad)
        .map((u) => ({ unidad: u, simbolos: simbolosCoincidentes.filter((s) => s.unidad === u.numero) }))
        .filter((grupo) => grupo.simbolos.length > 0),
    [simbolosCoincidentes, unidad],
  );

  const terminosVisibles = gruposTerminos.flatMap(([, lista]) => lista);
  const total = vista === 'terminos' ? terminosVisibles.length : gruposSimbolos.reduce((s, g) => s + g.simbolos.length, 0);
  const todosAbiertos = terminosVisibles.length > 0 && terminosVisibles.every((t) => abiertos.has(t.id));

  const alternar = (id: string) =>
    setAbiertos((previos) => {
      const siguientes = new Set(previos);
      if (siguientes.has(id)) siguientes.delete(id);
      else siguientes.add(id);
      return siguientes;
    });

  const cambiarVista = (nueva: Vista) => {
    const siguientes = new URLSearchParams(parametros);
    if (nueva === 'simbologia') siguientes.set('vista', 'simbologia');
    else siguientes.delete('vista');
    setParametros(siguientes, { replace: true });
  };

  return (
    <>
      <EncabezadoPagina
        etiqueta="Referencia conceptual"
        titulo="Glosario"
        descripcion={<p>Toque un término para ver su definición completa y su simbología.</p>}
      />

      <div role="tablist" aria-label="Vista del glosario" className="mb-4 inline-flex rounded-tarjeta bg-superficie p-1 shadow-sm ring-1 ring-borde/70">
        {(
          [
            ['terminos', 'Términos', 'libro'],
            ['simbologia', 'Simbología', 'formula'],
          ] as const
        ).map(([valor, etiqueta, icono]) => (
          <button
            key={valor}
            type="button"
            role="tab"
            aria-selected={vista === valor}
            onClick={() => cambiarVista(valor)}
            className={cx(
              'inline-flex items-center gap-2 rounded-[7px] px-4 py-2 text-sm transition-colors',
              vista === valor ? 'bg-marca font-semibold text-white' : 'font-medium text-tinta-secundaria hover:text-uabc-verde',
            )}
          >
            <Icono nombre={icono} className="h-4 w-4" />
            {etiqueta}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        <CampoBusqueda
          valor={consulta}
          onCambio={setConsulta}
          etiqueta={vista === 'terminos' ? 'Buscar término' : 'Buscar símbolo'}
          placeholder={vista === 'terminos' ? 'Buscar término…' : 'Buscar símbolo o significado…'}
        />
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <SelectorUnidad
            valor={unidad}
            onCambio={setUnidad}
            conteos={vista === 'terminos' ? contarPorUnidad(terminosCoincidentes) : contarPorUnidad(simbolosCoincidentes)}
          />
          <div className="flex items-center gap-3 text-sm text-tinta-secundaria">
            {vista === 'terminos' && terminosVisibles.length > 0 && (
              <button
                type="button"
                className="boton-texto text-[13px]"
                onClick={() => setAbiertos(todosAbiertos ? new Set() : new Set(terminosVisibles.map((t) => t.id)))}
              >
                {todosAbiertos ? 'Contraer todo' : 'Desplegar todo'}
              </button>
            )}
            <span>
              <span className="font-mono font-semibold text-tinta">{total}</span> resultados
            </span>
          </div>
        </div>
      </div>

      {total === 0 ? (
        <div className="mt-10 rounded-tarjeta border border-dashed border-borde bg-superficie/60 px-6 py-12 text-center">
          <p className="font-display text-base font-semibold text-uabc-verde-noche">Sin coincidencias</p>
          <p className="mt-1 text-sm text-tinta-secundaria">Pruebe con otra palabra o con otra unidad.</p>
        </div>
      ) : vista === 'terminos' ? (
        <div className="mt-8 space-y-7">
          {gruposTerminos.map(([letra, lista]) => (
            <section key={letra} className="scroll-mt-24">
              <div className="mb-3 flex items-center gap-3">
                <span className="grid h-7 w-7 place-items-center rounded-lg bg-marca font-display text-sm font-semibold text-white">
                  {letra}
                </span>
                <span className="h-px flex-1 bg-borde/60" />
              </div>
              <div className="grid items-start gap-3 md:grid-cols-2">
                {lista.map((termino) => (
                  <TarjetaTermino
                    key={termino.id}
                    termino={termino}
                    consulta={consulta.trim()}
                    abierto={abiertos.has(termino.id)}
                    onAlternar={() => alternar(termino.id)}
                  />
                ))}
              </div>
            </section>
          ))}
        </div>
      ) : (
        <div className="mt-8 space-y-8">
          {gruposSimbolos.map((grupo) => (
            <section key={grupo.unidad.numero}>
              <h2 className="mb-3 flex items-baseline gap-3">
                <span className="font-mono text-sm font-semibold text-uabc-dorado-hover">Unidad {grupo.unidad.romano}</span>
                <span className="text-base font-semibold text-uabc-verde-noche">{grupo.unidad.tituloCorto}</span>
              </h2>
              <div className="grid gap-3 md:grid-cols-2">
                {grupo.simbolos.map((simbolo) => (
                  <FilaSimbolo key={simbolo.id} simbolo={simbolo} consulta={consulta.trim()} />
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </>
  );
}
