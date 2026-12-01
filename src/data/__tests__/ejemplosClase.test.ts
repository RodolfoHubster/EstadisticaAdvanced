import { describe, expect, it } from 'vitest';
import type { ResultadoCalculadora } from '../../components/MathResults/tipos';
import { obtenerCalculadora } from '../../pages/Calculadoras/definiciones';
import { EJEMPLOS_CLASE } from '../ejemplosClase';

function resolver(id: string): ResultadoCalculadora {
  const ejemplo = EJEMPLOS_CLASE.find((e) => e.id === id)!;
  const calculadora = obtenerCalculadora(ejemplo.calculadora)!;
  return calculadora.calcular({ ...calculadora.valoresIniciales, ...ejemplo.valores });
}

function intervalo(id: string): [number, number] {
  const principal = resolver(id).principal;
  if (principal.tipo !== 'intervalo') throw new Error(`${id} no produce un intervalo`);
  return [principal.inferior, principal.superior];
}

function estadistico(id: string): { valor: number; rechaza: boolean | undefined } {
  const resultado = resolver(id);
  if (resultado.principal.tipo !== 'numero') throw new Error(`${id} no produce un estadístico`);
  return { valor: resultado.principal.valor, rechaza: resultado.decision?.rechazarH0 };
}

function coeficientes(id: string): number[] {
  const principal = resolver(id).principal;
  if (principal.tipo !== 'ecuacion') throw new Error(`${id} no produce una ecuación`);
  return principal.terminos.map((t) => t.coeficiente);
}

describe('Ejemplos de las notas de clase', () => {
  it('cada ejemplo tiene una calculadora válida y produce resultado', () => {
    for (const ejemplo of EJEMPLOS_CLASE) {
      expect(obtenerCalculadora(ejemplo.calculadora), ejemplo.id).toBeDefined();
      expect(() => resolver(ejemplo.id), ejemplo.id).not.toThrow();
    }
  });

  it('identificadores únicos', () => {
    expect(new Set(EJEMPLOS_CLASE.map((e) => e.id)).size).toBe(EJEMPLOS_CLASE.length);
  });

  it('1.3.1 reproduce los resultados de las notas', () => {
    const [li, ls] = intervalo('clase-aptitud-mecanica');
    expect((ls - li) / 2).toBeCloseTo(1.3, 2);
    expect(estadistico('clase-ladrillos')).toMatchObject({ valor: expect.closeTo(1.77, 2), rechaza: false });
    expect(estadistico('clase-piso-vinilo')).toMatchObject({ valor: expect.closeTo(-2.0, 2), rechaza: true });
    expect(estadistico('clase-neumaticos')).toMatchObject({ valor: expect.closeTo(-2.52, 2), rechaza: true });
  });

  it('1.3.2 reproduce los resultados de las notas', () => {
    const [li, ls] = intervalo('clase-punto-fusion');
    expect((ls - li) / 2).toBeCloseTo(0.19, 2);
    expect(estadistico('clase-liston')).toMatchObject({ valor: expect.closeTo(-4.12, 2), rechaza: true });
    const [ai, as] = intervalo('clase-contaminacion-aire');
    expect(ai).toBeCloseTo(1.65, 2);
    expect(as).toBeCloseTo(2.55, 2);
  });

  it('1.6 reproduce los resultados de las notas', () => {
    const [li, ls] = intervalo('clase-electricidad');
    expect(li).toBeCloseTo(32.17, 1);
    expect(ls).toBeCloseTo(116.63, 1);
    expect(estadistico('clase-alambre')).toMatchObject({ valor: expect.closeTo(2.65, 2), rechaza: true });
    expect(estadistico('clase-bombillas')).toMatchObject({ valor: expect.closeTo(1.38, 2), rechaza: false });
    expect(estadistico('clase-carbon')).toMatchObject({ valor: expect.closeTo(4.19, 2), rechaza: true });
    expect(estadistico('clase-catalizadores')).toMatchObject({ valor: expect.closeTo(-9.71, 1), rechaza: true });
  });

  it('1.9 reproduce los resultados de las notas', () => {
    expect(estadistico('clase-seguridad-prueba')).toMatchObject({ valor: expect.closeTo(4.03, 2), rechaza: true });
    const [si, ss] = intervalo('clase-seguridad-intervalo');
    expect(si).toBeCloseTo(2.84, 2);
    expect(ss).toBeCloseTo(7.56, 2);
    const [ai, as] = intervalo('clase-aguas-residuales');
    expect(ai).toBeCloseTo(-0.47, 2);
    expect(as).toBeCloseTo(27.01, 1);
  });

  it('1.5 y 1.8 reproducen los resultados de las notas', () => {
    const refraccion = resolver('clase-indice-refraccion').metricas;
    expect(refraccion.find((m) => m.etiqueta === 'Límite inferior para σ')?.valor).toBeCloseTo(0.0083, 4);
    expect(refraccion.find((m) => m.etiqueta === 'Límite superior para σ')?.valor).toBeCloseTo(0.016, 3);
    const sigma = resolver('clase-intervalo-sigma').metricas;
    expect(sigma.find((m) => m.etiqueta === 'Límite inferior para σ')?.valor).toBeCloseTo(1.152, 2);
    expect(sigma.find((m) => m.etiqueta === 'Límite superior para σ')?.valor).toBeCloseTo(3.71, 2);
    expect(estadistico('clase-obleas')).toMatchObject({ valor: expect.closeTo(22.94, 2), rechaza: false });
    expect(estadistico('clase-chapado')).toMatchObject({ valor: expect.closeTo(3.14, 2), rechaza: true });
    expect(estadistico('clase-carbon-varianzas')).toMatchObject({ valor: expect.closeTo(1.44, 2), rechaza: false });
    const [ci, cs] = intervalo('clase-catalizadores-varianzas');
    expect(ci).toBeCloseTo(0.04, 2);
    expect(cs).toBeCloseTo(1.44, 2);
  });

  it('regresión reproduce los resultados de las notas', () => {
    const [a, b] = coeficientes('clase-evaporacion');
    expect(a).toBeCloseTo(0.069, 3);
    expect(b).toBeCloseTo(0.00383, 5);
    const [b0, b1, b2] = coeficientes('clase-barras-aleacion');
    expect(b0).toBeCloseTo(46.4, 1);
    expect(b1).toBeCloseTo(7.78, 2);
    expect(b2).toBeCloseTo(-1.65, 2);
    const [c0, c1, c2] = coeficientes('clase-barniz');
    expect(c0).toBeCloseTo(12.2, 1);
    expect(c1).toBeCloseTo(-1.85, 2);
    expect(c2).toBeCloseTo(0.183, 3);
  });
});
