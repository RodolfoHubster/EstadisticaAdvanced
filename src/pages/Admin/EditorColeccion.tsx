/**
 * Editor genérico de una colección de Firestore: lista a la izquierda y
 * formulario a la derecha, guiado por un EsquemaColeccion.
 */
import { useCallback, useEffect, useMemo, useState, type FormEvent } from 'react';
import { Tarjeta } from '../../components/Cards/Tarjeta';
import { Icono } from '../../components/Iconos/Icono';
import { CampoOpciones } from '../../components/Inputs/CampoOpciones';
import { MensajeCampo } from '../../components/Inputs/MensajeCampo';
import { Formula } from '../../components/MathResults/Formula';
import { UNIDADES } from '../../data/temario';
import {
  eliminarDocumento,
  guardarDocumento,
  listarDocumentos,
  type DocumentoCrudo,
} from '../../services/firestoreService';
import { cx } from '../../utils/clases';
import { normalizar } from '../../utils/texto';
import { CampoValoresCalculadora } from './CampoValoresCalculadora';
import {
  aDocumento,
  aFormulario,
  CLAVE_VALORES,
  leerPares,
  type CampoAdmin,
  type EsquemaColeccion,
  type ValoresAdmin,
} from './esquemas';
import { mensajeErrorFirestore } from './mensajes';

function CampoAdministracion({
  campo,
  valores,
  error,
  onCambio,
}: {
  campo: CampoAdmin;
  valores: ValoresAdmin;
  error?: string;
  onCambio: (id: string, valor: string) => void;
}) {
  const id = `admin-${campo.id}`;
  const valor = valores[campo.id] ?? '';
  const claseCampo = cx('campo-base font-sans text-sm', error && 'border-estado-error bg-superficie');

  switch (campo.tipo) {
    case 'unidad':
      return (
        <CampoOpciones
          id={id}
          etiqueta={campo.etiqueta}
          valor={valor}
          onCambio={(v) => onCambio(campo.id, v)}
          opciones={UNIDADES.map((u) => ({ valor: String(u.numero), etiqueta: u.romano }))}
          ayuda={error}
        />
      );
    case 'seleccion':
      return (
        <CampoOpciones
          id={id}
          etiqueta={campo.etiqueta}
          valor={valor}
          onCambio={(v) => onCambio(campo.id, v)}
          opciones={campo.opciones ?? []}
        />
      );
    case 'booleano':
      return (
        <label className="flex cursor-pointer items-center gap-3 text-sm font-medium text-tinta">
          <input
            type="checkbox"
            checked={valor === 'si'}
            onChange={(evento) => onCambio(campo.id, evento.target.checked ? 'si' : 'no')}
            className="h-4 w-4 accent-uabc-verde"
          />
          {campo.etiqueta}
        </label>
      );
    case 'calculadora':
      return (
        <CampoValoresCalculadora
          etiqueta={campo.etiqueta}
          ayuda={campo.ayuda}
          calculadoraId={valor}
          valoresJson={valores[CLAVE_VALORES] ?? '{}'}
          onCambio={(calculadora, json) => {
            onCambio(campo.id, calculadora);
            onCambio(CLAVE_VALORES, json);
          }}
        />
      );
    case 'lista':
      return (
        <div>
          <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-tinta">
            {campo.etiqueta}
          </label>
          <select id={id} value={valor} onChange={(evento) => onCambio(campo.id, evento.target.value)} className={claseCampo}>
            {(campo.opciones ?? []).map((opcion) => (
              <option key={opcion.valor} value={opcion.valor}>
                {opcion.etiqueta}
              </option>
            ))}
          </select>
        </div>
      );
    case 'textoLargo':
    case 'pares': {
      const pares = campo.tipo === 'pares' ? campo.pares : undefined;
      const vistaPrevia = pares ? leerPares(valor, ['primera', 'segunda']) : [];
      return (
        <div>
          <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-tinta">
            {campo.etiqueta}
          </label>
          <textarea
            id={id}
            rows={campo.filas ?? 4}
            value={valor}
            onChange={(evento) => onCambio(campo.id, evento.target.value)}
            placeholder={pares ? pares.ejemplo : campo.placeholder}
            className={cx(claseCampo, 'resize-y leading-6', pares && 'font-mono text-[13px]')}
          />
          <MensajeCampo
            id={`${id}-mensaje`}
            error={error}
            ayuda={
              pares
                ? `Una línea por elemento, con el formato: ${pares.ejemplo}. Use _{ } para subíndices y ^{ } para superíndices.`
                : campo.ayuda
            }
          />
          {pares && vistaPrevia.length > 0 && (
            <div className="mt-2 space-y-1 rounded-lg bg-fondo/70 px-3 py-2 text-sm">
              <p className="etiqueta-seccion">Vista previa</p>
              {vistaPrevia.map((elemento, i) => {
                const partes = [elemento.primera, elemento.segunda];
                return (
                  <p key={i}>
                    {pares.formula === 1 && partes[0] && <span className="mr-2 text-tinta-secundaria">{partes[0]}:</span>}
                    <Formula expresion={partes[pares.formula]} className="font-medium text-uabc-verde" />
                    {pares.formula === 0 && <span className="ml-2 text-tinta-secundaria">{partes[1]}</span>}
                  </p>
                );
              })}
            </div>
          )}
        </div>
      );
    }
    default:
      return (
        <div>
          <label htmlFor={id} className="mb-1.5 flex items-center gap-2 text-sm font-medium text-tinta">
            {campo.etiqueta}
            {campo.id === 'simbolo' && valor && (
              <span className="rounded bg-uabc-verde-tenue px-1.5 text-uabc-verde">
                <Formula expresion={valor} />
              </span>
            )}
          </label>
          <input
            id={id}
            type={campo.tipo === 'url' ? 'url' : 'text'}
            value={valor}
            placeholder={campo.placeholder}
            onChange={(evento) => onCambio(campo.id, evento.target.value)}
            className={claseCampo}
          />
          <MensajeCampo id={`${id}-mensaje`} error={error} ayuda={campo.ayuda} />
        </div>
      );
  }
}

type Mensaje = { tipo: 'exito' | 'error'; texto: string };

export function EditorColeccion({ esquema }: { esquema: EsquemaColeccion }) {
  const [documentos, setDocumentos] = useState<DocumentoCrudo[] | null>(null);
  const [errorCarga, setErrorCarga] = useState<string | null>(null);
  const [seleccion, setSeleccion] = useState<string | null>(null);
  const [valores, setValores] = useState<ValoresAdmin>({});
  const [errores, setErrores] = useState<Record<string, string>>({});
  const [ocupado, setOcupado] = useState(false);
  const [mensaje, setMensaje] = useState<Mensaje | null>(null);
  const [confirmarEliminacion, setConfirmarEliminacion] = useState(false);
  const [filtro, setFiltro] = useState('');

  const cargar = useCallback(async () => {
    try {
      const lista = await listarDocumentos(esquema.coleccion);
      setDocumentos([...lista].sort(esquema.ordenar));
      setErrorCarga(null);
    } catch (error) {
      setErrorCarga(mensajeErrorFirestore(error));
    }
  }, [esquema]);

  useEffect(() => {
    let vigente = true;
    listarDocumentos(esquema.coleccion)
      .then((lista) => {
        if (!vigente) return;
        setDocumentos([...lista].sort(esquema.ordenar));
        setErrorCarga(null);
      })
      .catch((error: unknown) => vigente && setErrorCarga(mensajeErrorFirestore(error)));
    return () => {
      vigente = false;
    };
  }, [esquema]);

  const visibles = useMemo(() => {
    const q = normalizar(filtro.trim());
    return (documentos ?? []).filter(
      (d) => !q || normalizar(`${esquema.titular(d.datos)} ${esquema.detallar(d.datos)}`).includes(q),
    );
  }, [documentos, filtro, esquema]);

  const abrir = (id: string | null) => {
    const documento = id ? documentos?.find((d) => d.id === id) : null;
    setSeleccion(id ?? 'nuevo');
    setValores(aFormulario(esquema, documento?.datos ?? null));
    setErrores({});
    setMensaje(null);
    setConfirmarEliminacion(false);
  };

  const cambiar = (id: string, valor: string) => {
    setValores((previos) => ({ ...previos, [id]: valor }));
    setErrores((previos) => {
      if (!(id in previos)) return previos;
      const restantes = { ...previos };
      delete restantes[id];
      return restantes;
    });
  };

  const guardar = async (evento: FormEvent) => {
    evento.preventDefault();
    const conversion = aDocumento(esquema, valores);
    if (conversion.errores) {
      setErrores(conversion.errores);
      setMensaje({ tipo: 'error', texto: 'Revise los campos marcados.' });
      return;
    }
    setOcupado(true);
    try {
      const id = await guardarDocumento(esquema.coleccion, seleccion === 'nuevo' ? null : seleccion, conversion.datos);
      await cargar();
      setSeleccion(id);
      setMensaje({ tipo: 'exito', texto: 'Cambios guardados. Ya son visibles para los alumnos.' });
    } catch (error) {
      setMensaje({ tipo: 'error', texto: mensajeErrorFirestore(error) });
    } finally {
      setOcupado(false);
    }
  };

  const eliminar = async () => {
    if (!seleccion || seleccion === 'nuevo') return;
    setOcupado(true);
    try {
      await eliminarDocumento(esquema.coleccion, seleccion);
      await cargar();
      setSeleccion(null);
      setMensaje(null);
    } catch (error) {
      setMensaje({ tipo: 'error', texto: mensajeErrorFirestore(error) });
    } finally {
      setOcupado(false);
      setConfirmarEliminacion(false);
    }
  };

  return (
    <div className="grid items-start gap-6 lg:grid-cols-12">
      <Tarjeta
        etiqueta={`${documentos?.length ?? 0} registros`}
        titulo={esquema.titulo}
        icono={esquema.icono}
        className="lg:col-span-5"
        cuerpoClassName="p-0"
        acciones={
          <button type="button" className="boton-primario px-3 py-1.5 text-[13px]" onClick={() => abrir(null)}>
            <Icono nombre="mas" className="h-4 w-4" />
            Nuevo
          </button>
        }
      >
        <div className="border-b border-fondo px-4 py-3">
          <input
            type="search"
            value={filtro}
            onChange={(evento) => setFiltro(evento.target.value)}
            placeholder="Filtrar…"
            aria-label={`Filtrar ${esquema.titulo.toLowerCase()}`}
            className="campo-base py-2 font-sans text-sm"
          />
        </div>
        {errorCarga ? (
          <p className="px-5 py-4 text-sm text-estado-error">{errorCarga}</p>
        ) : documentos === null ? (
          <p className="px-5 py-4 text-sm text-tinta-secundaria">Cargando…</p>
        ) : visibles.length === 0 ? (
          <p className="px-5 py-4 text-sm text-tinta-secundaria">
            {documentos.length === 0 ? `Aún no hay registros. Use "Nuevo" para agregar un ${esquema.singular}.` : 'Sin coincidencias.'}
          </p>
        ) : (
          <ul className="max-h-[60vh] divide-y divide-fondo overflow-y-auto">
            {visibles.map((documento) => (
              <li key={documento.id}>
                <button
                  type="button"
                  onClick={() => abrir(documento.id)}
                  className={cx(
                    'flex w-full flex-col items-start px-5 py-2.5 text-left transition-colors',
                    seleccion === documento.id ? 'bg-uabc-verde-tenue' : 'hover:bg-fondo/60',
                  )}
                >
                  <span className="text-sm font-medium text-tinta">
                    <Formula expresion={esquema.titular(documento.datos)} className="font-sans" />
                  </span>
                  <span className="text-xs text-tinta-secundaria">{esquema.detallar(documento.datos)}</span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </Tarjeta>

      <div className="lg:col-span-7">
        {!seleccion ? (
          <div className="rounded-tarjeta border border-dashed border-borde bg-superficie/60 px-6 py-12 text-center text-sm text-tinta-secundaria">
            Seleccione un registro de la lista o cree uno nuevo.
          </div>
        ) : (
          <form onSubmit={guardar} noValidate>
            <Tarjeta
              etiqueta={seleccion === 'nuevo' ? 'Nuevo registro' : 'Edición'}
              titulo={seleccion === 'nuevo' ? `Agregar ${esquema.singular}` : `Editar ${esquema.singular}`}
              icono="lapiz"
            >
              <div className="grid grid-cols-1 gap-x-4 gap-y-5 sm:grid-cols-2">
                {esquema.campos.map((campo) => (
                  <div key={campo.id} className={campo.ancho === 'medio' ? 'sm:col-span-1' : 'sm:col-span-2'}>
                    <CampoAdministracion campo={campo} valores={valores} error={errores[campo.id]} onCambio={cambiar} />
                  </div>
                ))}
              </div>

              {mensaje && (
                <p
                  role={mensaje.tipo === 'error' ? 'alert' : 'status'}
                  className={cx(
                    'mt-5 rounded-lg px-3 py-2 text-sm',
                    mensaje.tipo === 'exito' ? 'bg-uabc-verde-tenue text-uabc-verde' : 'bg-estado-error/[0.06] text-estado-error',
                  )}
                >
                  {mensaje.texto}
                </p>
              )}

              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-fondo pt-5">
                <button type="submit" className="boton-primario" disabled={ocupado}>
                  {ocupado ? 'Guardando…' : 'Guardar'}
                </button>
                <button type="button" className="boton-secundario" onClick={() => setSeleccion(null)} disabled={ocupado}>
                  Cancelar
                </button>
                {seleccion !== 'nuevo' &&
                  (confirmarEliminacion ? (
                    <span className="ml-auto flex items-center gap-2 text-sm">
                      ¿Eliminar definitivamente?
                      <button type="button" className="rounded-lg bg-estado-error px-3 py-2 font-medium text-white" onClick={eliminar} disabled={ocupado}>
                        Sí, eliminar
                      </button>
                      <button type="button" className="boton-texto" onClick={() => setConfirmarEliminacion(false)}>
                        No
                      </button>
                    </span>
                  ) : (
                    <button
                      type="button"
                      className="ml-auto inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-estado-error hover:bg-estado-error/[0.06]"
                      onClick={() => setConfirmarEliminacion(true)}
                    >
                      <Icono nombre="papelera" className="h-4 w-4" />
                      Eliminar
                    </button>
                  ))}
              </div>
            </Tarjeta>
          </form>
        )}
      </div>
    </div>
  );
}
