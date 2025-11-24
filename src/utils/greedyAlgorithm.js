// Algoritmo Greedy Knapsack adaptado a los criterios reales de CECAR
// Basado en entrevista: evaluación por pares, distribución equitativa entre facultades,
// priorización por ODS y sostenibilidad

export const formatearMoneda = (valor) => {
  return `$${(valor / 1000000).toFixed(1)}M`;
};

export class GreedyKnapsack {
  constructor(proyectos, presupuestoTotal) {
    // Filtrar solo proyectos elegibles (≥70 puntos según criterio CECAR)
    this.proyectos = proyectos.filter(p => p.puntuacionPares >= 70);
    this.presupuestoTotal = presupuestoTotal;
    this.pasos = [];
    this.resultado = {
      proyectosSeleccionados: [],
      costoTotal: 0,
      beneficioTotal: 0,
      presupuestoRestante: presupuestoTotal,
      distribucionPorFacultad: {}
    };
  }

  // Paso 1: Calcular ratio beneficio/costo y ordenar
  ordenarPorRatio() {
    const proyectosConRatio = this.proyectos.map(p => ({
      ...p,
      ratio: p.beneficio / p.costo
    }));

    // Ordenar por múltiples criterios según importancia para CECAR:
    // 1. Enfoque en sostenibilidad (prioridad institucional)
    // 2. Ratio beneficio/costo
    // 3. Puntuación de pares evaluadores
    // 4. Impacto social
    proyectosConRatio.sort((a, b) => {
      // Priorizar sostenibilidad
      if (a.enfoqueSostenibilidad && !b.enfoqueSostenibilidad) return -1;
      if (!a.enfoqueSostenibilidad && b.enfoqueSostenibilidad) return 1;
      
      // Luego por ratio
      if (b.ratio !== a.ratio) return b.ratio - a.ratio;
      
      // Luego por puntuación de pares
      if (b.puntuacionPares !== a.puntuacionPares) {
        return b.puntuacionPares - a.puntuacionPares;
      }
      
      // Finalmente por impacto social
      const impactoValor = { 'Muy Alto': 3, 'Alto': 2, 'Medio': 1 };
      return (impactoValor[b.impactoSocial] || 0) - (impactoValor[a.impactoSocial] || 0);
    });

    this.pasos.push({
      tipo: 'ordenar',
      descripcion: `📊 Proyectos ordenados por criterios CECAR: Sostenibilidad → Ratio B/C → Puntuación Pares (≥70) → Impacto Social`,
      proyectos: proyectosConRatio.map(p => ({
        id: p.id,
        nombre: p.nombre,
        ratio: p.ratio.toFixed(2),
        puntuacionPares: p.puntuacionPares,
        enfoqueSostenibilidad: p.enfoqueSostenibilidad,
        impactoSocial: p.impactoSocial,
        facultad: p.facultad
      }))
    });

    return proyectosConRatio;
  }

  // Verificar distribución equitativa entre facultades
  verificarDistribucionEquitativa(proyecto) {
    const facultad = proyecto.facultad;
    const proyectosPorFacultad = this.resultado.distribucionPorFacultad[facultad] || 0;
    
    // Permitir máximo 40% del presupuesto total por facultad
    const presupuestoMaxPorFacultad = this.presupuestoTotal * 0.4;
    const costoAcumuladoFacultad = this.resultado.proyectosSeleccionados
      .filter(p => p.facultad === facultad)
      .reduce((sum, p) => sum + p.costo, 0);
    
    return (costoAcumuladoFacultad + proyecto.costo) <= presupuestoMaxPorFacultad;
  }

  // Paso 2: Seleccionar proyectos con criterio greedy
  seleccionarProyectos(proyectosOrdenados) {
    let presupuestoRestante = this.presupuestoTotal;
    let numeroSeleccionados = 0;

    for (let i = 0; i < proyectosOrdenados.length; i++) {
      const proyecto = proyectosOrdenados[i];
      
      // Verificar si el proyecto cabe en el presupuesto
      if (proyecto.costo <= presupuestoRestante) {
        // Verificar distribución equitativa por facultad (criterio CECAR)
        if (this.verificarDistribucionEquitativa(proyecto)) {
          // Seleccionar proyecto
          this.resultado.proyectosSeleccionados.push(proyecto);
          this.resultado.costoTotal += proyecto.costo;
          this.resultado.beneficioTotal += proyecto.beneficio;
          presupuestoRestante -= proyecto.costo;
          numeroSeleccionados++;

          // Actualizar distribución por facultad
          const facultad = proyecto.facultad;
          this.resultado.distribucionPorFacultad[facultad] = 
            (this.resultado.distribucionPorFacultad[facultad] || 0) + 1;

          this.pasos.push({
            tipo: 'seleccionar',
            descripcion: `✅ Proyecto "${proyecto.nombre}" SELECCIONADO | Facultad: ${proyecto.facultad.split(',')[0]}... | Puntuación: ${proyecto.puntuacionPares} pts | Ratio: ${proyecto.ratio.toFixed(2)} | Sostenibilidad: ${proyecto.enfoqueSostenibilidad ? 'Sí' : 'No'}`,
            proyecto: {
              id: proyecto.id,
              nombre: proyecto.nombre,
              costo: proyecto.costo,
              beneficio: proyecto.beneficio,
              ratio: proyecto.ratio,
              facultad: proyecto.facultad,
              puntuacionPares: proyecto.puntuacionPares
            },
            estado: {
              proyectosSeleccionados: numeroSeleccionados,
              costoAcumulado: this.resultado.costoTotal,
              beneficioAcumulado: this.resultado.beneficioTotal,
              presupuestoRestante: presupuestoRestante
            }
          });
        } else {
          // Rechazar por distribución equitativa
          this.pasos.push({
            tipo: 'rechazar',
            descripcion: `⚖️ Proyecto "${proyecto.nombre}" RECHAZADO - Excede límite de distribución equitativa para ${proyecto.facultad.split(',')[0]}...`,
            proyecto: {
              id: proyecto.id,
              nombre: proyecto.nombre,
              costo: proyecto.costo,
              razon: 'Distribución equitativa entre facultades'
            },
            estado: {
              proyectosSeleccionados: numeroSeleccionados,
              costoAcumulado: this.resultado.costoTotal,
              beneficioAcumulado: this.resultado.beneficioTotal,
              presupuestoRestante: presupuestoRestante
            }
          });
        }
      } else {
        // Rechazar por falta de presupuesto
        this.pasos.push({
          tipo: 'rechazar',
          descripcion: `❌ Proyecto "${proyecto.nombre}" RECHAZADO - Costo (${formatearMoneda(proyecto.costo)}) excede presupuesto restante (${formatearMoneda(presupuestoRestante)})`,
          proyecto: {
            id: proyecto.id,
            nombre: proyecto.nombre,
            costo: proyecto.costo,
            razon: 'Insuficiencia de presupuesto'
          },
          estado: {
            proyectosSeleccionados: numeroSeleccionados,
            costoAcumulado: this.resultado.costoTotal,
            beneficioAcumulado: this.resultado.beneficioTotal,
            presupuestoRestante: presupuestoRestante
          }
        });
      }
    }

    this.resultado.presupuestoRestante = presupuestoRestante;
  }

  // Ejecutar el algoritmo completo
  ejecutar() {
    // Paso 1: Ordenar
    const proyectosOrdenados = this.ordenarPorRatio();

    // Paso 2: Seleccionar
    this.seleccionarProyectos(proyectosOrdenados);

    // Paso final: Resumen
    const roi = this.resultado.costoTotal > 0 
      ? ((this.resultado.beneficioTotal / this.resultado.costoTotal) * 100).toFixed(1)
      : 0;

    this.pasos.push({
      tipo: 'finalizar',
      descripcion: `🎉 Proceso completado: ${this.resultado.proyectosSeleccionados.length} proyectos seleccionados de ${this.proyectos.length} elegibles (≥70 puntos) | ROI: ${roi}%`,
      resultado: this.resultado
    });

    return {
      pasos: this.pasos,
      resultado: this.resultado
    };
  }

  // Métodos auxiliares para navegación paso a paso
  getPaso(index) {
    return this.pasos[index];
  }

  getTotalPasos() {
    return this.pasos.length;
  }
}

export default GreedyKnapsack;