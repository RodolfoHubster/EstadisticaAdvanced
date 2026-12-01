/**
 * Área docente: acceso con la cuenta institucional de Google y administración
 * del contenido publicado (avisos, ejemplos, glosario, simbología, formulario y bibliografía).
 */
import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Tarjeta } from '../../components/Cards/Tarjeta';
import { Icono, type NombreIcono } from '../../components/Iconos/Icono';
import { EstadoCarga } from '../../components/Layout/EstadoCarga';
import { cerrarSesion, esAdministrador, observarSesion, type User } from '../../services/authService';
import { firebaseConfigurado } from '../../services/firebaseConfig';
import { cx } from '../../utils/clases';
import { AccesoDocente } from './AccesoDocente';
import { EditorColeccion } from './EditorColeccion';
import { ESQUEMAS } from './esquemas';
import { Herramientas } from './Herramientas';

type EstadoSesion =
  | { tipo: 'cargando' }
  | { tipo: 'anonimo' }
  | { tipo: 'sinPermiso'; usuario: User }
  | { tipo: 'docente'; usuario: User };

const SECCIONES: { clave: string; etiqueta: string; icono: NombreIcono }[] = [
  ...ESQUEMAS.map((esquema) => ({ clave: esquema.clave, etiqueta: esquema.titulo, icono: esquema.icono })),
  { clave: 'herramientas', etiqueta: 'Herramientas', icono: 'procesador' },
];

function ConfiguracionPendiente() {
  return (
    <div className="mx-auto max-w-2xl">
      <Tarjeta etiqueta="Área docente" titulo="Firebase aún no está configurado" icono="candado">
        <p className="text-sm leading-relaxed text-tinta-secundaria">
          El inicio de sesión requiere conectar el sistema con un proyecto de Firebase. Copie{' '}
          <span className="font-mono text-tinta">.env.example</span> como{' '}
          <span className="font-mono text-tinta">.env.local</span>, capture los valores del proyecto, vuelva a compilar y
          habilite el proveedor Google en Firebase Authentication.
        </p>
      </Tarjeta>
    </div>
  );
}

function PanelDocente({ usuario }: { usuario: User }) {
  const [parametros, setParametros] = useSearchParams();
  const clave = SECCIONES.some((s) => s.clave === parametros.get('seccion')) ? parametros.get('seccion')! : SECCIONES[0].clave;
  const esquema = ESQUEMAS.find((e) => e.clave === clave);

  return (
    <>
      <header className="mb-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="etiqueta-seccion flex items-center gap-2.5">
            <span aria-hidden="true" className="h-px w-7 bg-uabc-dorado" />
            Área docente
          </p>
          <h1 className="mt-2 text-[1.9rem] font-semibold tracking-tight text-uabc-verde">Administración de contenido</h1>
        </div>
        <div className="flex items-center gap-3 text-sm text-tinta-secundaria">
          <span className="inline-flex items-center gap-1.5">
            <Icono nombre="usuario" className="h-4 w-4" />
            {usuario.email}
          </span>
          <button type="button" className="boton-secundario px-3 py-1.5 text-[13px]" onClick={() => void cerrarSesion()}>
            <Icono nombre="salir" className="h-4 w-4" />
            Cerrar sesión
          </button>
        </div>
      </header>

      <nav aria-label="Secciones de administración" className="-mx-1 mb-6 flex gap-1.5 overflow-x-auto px-1 pb-1">
        {SECCIONES.map((seccion) => (
          <button
            key={seccion.clave}
            type="button"
            onClick={() => setParametros({ seccion: seccion.clave }, { replace: true })}
            className={cx(
              'inline-flex shrink-0 items-center gap-2 rounded-lg px-3.5 py-2 text-sm transition-colors',
              seccion.clave === clave
                ? 'bg-marca font-semibold text-white'
                : 'bg-superficie font-medium text-tinta-secundaria ring-1 ring-borde hover:text-uabc-verde',
            )}
          >
            <Icono nombre={seccion.icono} className="h-4 w-4" />
            {seccion.etiqueta}
          </button>
        ))}
      </nav>

      {esquema ? (
        <EditorColeccion key={esquema.clave} esquema={esquema} />
      ) : (
        <Herramientas correo={usuario.email ?? ''} />
      )}
    </>
  );
}

export default function Admin() {
  const [estado, setEstado] = useState<EstadoSesion>({ tipo: 'cargando' });

  useEffect(() => {
    if (!firebaseConfigurado) return;
    return observarSesion(async (usuario) => {
      if (!usuario) {
        setEstado({ tipo: 'anonimo' });
        return;
      }
      setEstado({ tipo: 'cargando' });
      setEstado((await esAdministrador(usuario)) ? { tipo: 'docente', usuario } : { tipo: 'sinPermiso', usuario });
    });
  }, []);

  if (!firebaseConfigurado) return <ConfiguracionPendiente />;

  switch (estado.tipo) {
    case 'cargando':
      return <EstadoCarga mensaje="Verificando sesión…" />;
    case 'anonimo':
      return <AccesoDocente />;
    case 'sinPermiso':
      return (
        <div className="mx-auto max-w-2xl">
          <Tarjeta etiqueta="Área docente" titulo="Cuenta sin permisos de administración" icono="candado">
            <p className="text-sm leading-relaxed text-tinta-secundaria">
              La cuenta <span className="font-medium text-tinta">{estado.usuario.email}</span> es institucional, pero aún no está
              registrada como docente. Un administrador debe crear en Firestore, dentro de la colección{' '}
              <span className="font-mono text-tinta">administradores</span>, un documento cuyo identificador sea este correo:
            </p>
            <p className="mt-3 select-all rounded-lg bg-fondo px-3 py-2 font-mono text-sm text-tinta">{estado.usuario.email?.toLowerCase()}</p>
            <button type="button" className="boton-secundario mt-4" onClick={() => void cerrarSesion()}>
              <Icono nombre="salir" className="h-4 w-4" />
              Cerrar sesión
            </button>
          </Tarjeta>
        </div>
      );
    case 'docente':
      return <PanelDocente usuario={estado.usuario} />;
  }
}
