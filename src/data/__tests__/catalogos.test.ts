import { describe, expect, it } from 'vitest';
import { aDocumento, aFormulario, ESQUEMAS } from '../../pages/Admin/esquemas';
import { BIBLIOGRAFIA_LOCAL } from '../bibliografia';
import { GLOSARIO_LOCAL } from '../glosario';
import { SIMBOLOGIA_LOCAL } from '../simbologia';

describe('Catálogos locales', () => {
  it('los identificadores son únicos en cada catálogo', () => {
    for (const catalogo of [GLOSARIO_LOCAL, SIMBOLOGIA_LOCAL, BIBLIOGRAFIA_LOCAL]) {
      const ids = catalogo.map((e) => e.id);
      expect(new Set(ids).size).toBe(ids.length);
    }
  });

  it('cada término tiene un resumen más breve que su definición', () => {
    for (const termino of GLOSARIO_LOCAL) {
      expect(termino.resumen.length, termino.id).toBeGreaterThan(0);
      expect(termino.resumen.length, termino.id).toBeLessThanOrEqual(90);
    }
  });

  it('los enlaces de la bibliografía son URL válidas o están vacíos', () => {
    for (const libro of BIBLIOGRAFIA_LOCAL) {
      if (libro.enlace) expect(libro.enlace).toMatch(/^https?:\/\//);
    }
  });
});

describe('Conversión de formularios del área docente', () => {
  const esquema = (clave: string) => ESQUEMAS.find((e) => e.clave === clave)!;

  it('un término del glosario conserva su simbología al ir y volver del formulario', () => {
    const termino = GLOSARIO_LOCAL.find((t) => t.id === 'distribucion-t')!;
    const formulario = aFormulario(esquema('glosario'), termino);
    const resultado = aDocumento(esquema('glosario'), formulario);
    expect(resultado.errores).toBeUndefined();
    expect(resultado.datos).toMatchObject({ termino: termino.termino, unidad: 1, simbologia: termino.simbologia });
  });

  it('un tema del formulario conserva sus fórmulas, con y sin etiqueta', () => {
    const formulario = esquema('formulario');
    const valores = {
      ...aFormulario(formulario, null),
      titulo: 'Media',
      unidad: '1',
      seccion: '1.3.2',
      expresiones: 'Intervalo | x̄ ± t_{α/2} · s/√n\nt = (x̄ − μ_{0}) / (s/√n)',
    };
    const resultado = aDocumento(formulario, valores);
    expect(resultado.datos?.expresiones).toEqual([
      { etiqueta: 'Intervalo', expresion: 'x̄ ± t_{α/2} · s/√n' },
      { etiqueta: '', expresion: 't = (x̄ − μ_{0}) / (s/√n)' },
    ]);
    expect(aFormulario(formulario, resultado.datos!).expresiones).toBe(valores.expresiones);
  });

  it('valida campos obligatorios y enlaces', () => {
    const libros = esquema('bibliografia');
    const resultado = aDocumento(libros, { ...aFormulario(libros, null), titulo: 'Libro', autores: '', enlace: 'ftp://x' });
    expect(resultado.errores).toMatchObject({ autores: expect.any(String), enlace: expect.any(String) });
  });

  it('un ejemplo guarda la calculadora y sus datos', () => {
    const ejemplos = esquema('ejemplos');
    const formulario = {
      ...aFormulario(ejemplos, null),
      titulo: 'Ejemplo',
      unidad: '1',
      enunciado: 'Enunciado',
      calculadora: 'media-muestra-grande',
      valores: JSON.stringify({ n: '48', media: '52.3' }),
    };
    expect(aDocumento(ejemplos, formulario).datos).toMatchObject({
      calculadora: 'media-muestra-grande',
      valores: { n: '48', media: '52.3' },
    });
  });
});
