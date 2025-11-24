import React, { useState, useEffect } from 'react';
import './App.css';
import { projectsData, PRESUPUESTO_TOTAL } from './data/projectsData';
import { GreedyKnapsack } from './utils/greedyAlgorithm';
import ProjectCard from './components/ProjectCard';
import Controls from './components/Controls';
import Statistics from './components/Statistics';

function App() {
  const [algoritmo, setAlgoritmo] = useState(null);
  const [pasoActual, setPasoActual] = useState(0);
  const [ejecutando, setEjecutando] = useState(false);
  const [finalizado, setFinalizado] = useState(false);
  const [proyectosConEstado, setProyectosConEstado] = useState([]);
  const [pasoActualData, setPasoActualData] = useState(null);
  const [resultadoFinal, setResultadoFinal] = useState({
    proyectosSeleccionados: [],
    costoTotal: 0,
    beneficioTotal: 0,
    presupuestoRestante: PRESUPUESTO_TOTAL
  });

  // Inicializar el algoritmo
  const iniciarAlgoritmo = () => {
    const nuevoAlgoritmo = new GreedyKnapsack(projectsData, PRESUPUESTO_TOTAL);
    const { pasos, resultado } = nuevoAlgoritmo.ejecutar();
    
    setAlgoritmo(nuevoAlgoritmo);
    setEjecutando(true);
    setFinalizado(false);
    setPasoActual(1);
    
    // Inicializar proyectos con estado pendiente
    const proyectosIniciales = projectsData.map(p => ({
      ...p,
      estado: 'pendiente'
    }));
    setProyectosConEstado(proyectosIniciales);
    
    // Mostrar primer paso
    mostrarPaso(1, nuevoAlgoritmo);
  };

  // Mostrar un paso específico
  const mostrarPaso = (numeroPaso, algo = algoritmo) => {
    if (!algo) return;

    const paso = algo.getPaso(numeroPaso - 1);
    if (!paso) return;

    setPasoActualData(paso);

    // Actualizar estados de los proyectos
    if (paso.tipo === 'ordenar') {
      const proyectosOrdenados = paso.proyectos.map(p => {
        const proyectoCompleto = projectsData.find(pr => pr.id === p.id);
        return {
          ...proyectoCompleto,
          estado: 'pendiente',
          ratio: parseFloat(p.ratio)
        };
      });
      setProyectosConEstado(proyectosOrdenados);
    } else if (paso.tipo === 'seleccionar' || paso.tipo === 'rechazar') {
      setProyectosConEstado(prev => {
        return prev.map(p => {
          if (p.id === paso.proyecto.id) {
            return {
              ...p,
              estado: paso.tipo === 'seleccionar' ? 'seleccionado' : 'rechazado'
            };
          }
          return p;
        });
      });

      // Actualizar resultado parcial
      if (paso.estado) {
        setResultadoFinal({
          proyectosSeleccionados: algo.resultado.proyectosSeleccionados.slice(0, paso.estado.proyectosSeleccionados),
          costoTotal: paso.estado.costoAcumulado,
          beneficioTotal: paso.estado.beneficioAcumulado,
          presupuestoRestante: paso.estado.presupuestoRestante
        });
      }
    } else if (paso.tipo === 'finalizar') {
      setResultadoFinal(paso.resultado);
      setFinalizado(true);
    }
  };

  // Avanzar al siguiente paso
  const siguientePaso = () => {
    if (!algoritmo) return;

    const siguienteNumero = pasoActual + 1;
    if (siguienteNumero <= algoritmo.getTotalPasos()) {
      setPasoActual(siguienteNumero);
      mostrarPaso(siguienteNumero);

      if (siguienteNumero === algoritmo.getTotalPasos()) {
        setFinalizado(true);
      }
    }
  };

  // Retroceder al paso anterior
  const pasoAnterior = () => {
    if (!algoritmo || pasoActual <= 1) return;

    const anteriorNumero = pasoActual - 1;
    setPasoActual(anteriorNumero);
    setFinalizado(false);
    
    reconstruirHastaPaso(anteriorNumero);
  };

  // Reconstruir el estado hasta un paso específico
  const reconstruirHastaPaso = (numeroPaso) => {
    if (!algoritmo) return;

    let proyectosTemp = projectsData.map(p => ({ ...p, estado: 'pendiente' }));
    
    for (let i = 0; i < numeroPaso; i++) {
      const paso = algoritmo.getPaso(i);
      
      if (paso.tipo === 'ordenar') {
        proyectosTemp = paso.proyectos.map(p => {
          const proyectoCompleto = projectsData.find(pr => pr.id === p.id);
          return {
            ...proyectoCompleto,
            estado: 'pendiente',
            ratio: parseFloat(p.ratio)
          };
        });
      } else if (paso.tipo === 'seleccionar' || paso.tipo === 'rechazar') {
        proyectosTemp = proyectosTemp.map(p => {
          if (p.id === paso.proyecto.id) {
            return {
              ...p,
              estado: paso.tipo === 'seleccionar' ? 'seleccionado' : 'rechazado'
            };
          }
          return p;
        });
      }
    }

    setProyectosConEstado(proyectosTemp);
    mostrarPaso(numeroPaso);
  };

  // Ver resultado final directamente
  const verResultadoFinal = () => {
    if (!algoritmo) return;

    const totalPasos = algoritmo.getTotalPasos();
    setPasoActual(totalPasos);
    mostrarPaso(totalPasos);
    setFinalizado(true);
  };

  // Reiniciar todo
  const reiniciar = () => {
    setAlgoritmo(null);
    setPasoActual(0);
    setEjecutando(false);
    setFinalizado(false);
    setProyectosConEstado(projectsData.map(p => ({ ...p, estado: 'pendiente' })));
    setPasoActualData(null);
    setResultadoFinal({
      proyectosSeleccionados: [],
      costoTotal: 0,
      beneficioTotal: 0,
      presupuestoRestante: PRESUPUESTO_TOTAL
    });
  };

  // Inicializar proyectos al cargar
  useEffect(() => {
    setProyectosConEstado(projectsData.map(p => ({ ...p, estado: 'pendiente' })));
  }, []);

  return (
    <div className="App">
      <header className="App-header">
        <div className="header-content">
          <img 
            src="https://cecar.edu.co/images/logocecar.png" 
            alt="CECAR Logo" 
            className="logo"
          />
          <div className="header-text">
            <h1>🎓 Sistema de Selección de Proyectos de Investigación</h1>
            <p>Algoritmo Greedy - Optimización con Criterios Institucionales</p>
            <p className="university">Corporación Universitaria del Caribe - CECAR</p>
          </div>
        </div>
      </header>

      <main className="App-main">
        <section className="intro-section">
          <div className="intro-content">
            <h2>📋 Contexto del Problema</h2>
            <p>
              La Dirección de Investigación de CECAR debe seleccionar proyectos mediante 
              <strong> convocatoria interna</strong>, enfrentando las siguientes problemáticas identificadas:
            </p>
            
            <div className="problem-list">
              <div className="problem-item">
                <span className="problem-icon">💰</span>
                <div>
                  <strong>Limitación presupuestaria:</strong> Recursos limitados con alta participación 
                  de proyectos de todas las facultades
                </div>
              </div>
              
              <div className="problem-item">
                <span className="problem-icon">⚖️</span>
                <div>
                  <strong>Distribución equitativa:</strong> Necesidad de distribuir recursos de forma 
                  equitativa entre las 4 facultades
                </div>
              </div>
              
              <div className="problem-item">
                <span className="problem-icon">📊</span>
                <div>
                  <strong>Evaluación por pares:</strong> Proceso de selección por pares ciegos con 
                  puntuación mínima de 70 puntos para ser elegible
                </div>
              </div>
              
              <div className="problem-item">
                <span className="problem-icon">🌱</span>
                <div>
                  <strong>Criterios institucionales:</strong> Priorizar proyectos que respondan a ODS, 
                  sostenibilidad (misión institucional) e impacto social
                </div>
              </div>
              
              <div className="problem-item">
                <span className="problem-icon">📝</span>
                <div>
                  <strong>Proceso manual:</strong> Actualmente se realiza de forma manual con formatos 
                  físicos, generando retrasos (necesidad identificada de software)
                </div>
              </div>
            </div>

            <div className="budget-info">
              <span className="budget-label">💵 Presupuesto Disponible por Convocatoria:</span>
              <span className="budget-value">
                ${PRESUPUESTO_TOTAL.toLocaleString('es-CO')} COP
              </span>
            </div>

            <div className="solution-box">
              <h3>🎯 Solución Propuesta</h3>
              <p>
                Este sistema implementa un <strong>algoritmo Greedy</strong> que automatiza la selección 
                considerando múltiples criterios simultáneamente: sostenibilidad, ratio beneficio/costo, 
                puntuación de pares (≥70), impacto social y distribución equitativa entre facultades.
              </p>
            </div>
          </div>
        </section>

        <Controls
          onIniciar={iniciarAlgoritmo}
          onSiguiente={siguientePaso}
          onAtras={pasoAnterior}
          onReiniciar={reiniciar}
          onFinalizar={verResultadoFinal}
          pasoActual={pasoActual}
          totalPasos={algoritmo ? algoritmo.getTotalPasos() : 0}
          ejecutando={ejecutando}
          finalizado={finalizado}
        />

        {pasoActualData && (
          <div className="current-step-info">
            <div className={`step-description ${pasoActualData.tipo}`}>
              <span className="step-icon">
                {pasoActualData.tipo === 'ordenar' && '📊'}
                {pasoActualData.tipo === 'seleccionar' && '✅'}
                {pasoActualData.tipo === 'rechazar' && '❌'}
                {pasoActualData.tipo === 'finalizar' && '🎉'}
              </span>
              <span className="step-text">{pasoActualData.descripcion}</span>
            </div>
          </div>
        )}

        {(ejecutando || finalizado) && (
          <Statistics 
            resultado={resultadoFinal}
            presupuestoTotal={PRESUPUESTO_TOTAL}
          />
        )}

        <section className="projects-section">
          <h2>🗂️ Propuestas de Investigación</h2>
          <p className="section-subtitle">
            Total: {projectsData.length} proyectos | Elegibles (≥70 pts): {projectsData.filter(p => p.puntuacionPares >= 70).length}
          </p>
          <div className="projects-grid">
            {proyectosConEstado.map((proyecto, index) => (
              <ProjectCard
                key={proyecto.id}
                proyecto={proyecto}
                estado={proyecto.estado}
                index={index}
              />
            ))}
          </div>
        </section>

        {finalizado && (
          <section className="conclusion-section">
            <h2>📝 Conclusiones y Análisis</h2>
            <div className="conclusion-content">
              <h3>Resultados de la Selección</h3>
              <p>
                El algoritmo Greedy ha seleccionado <strong>{resultadoFinal.proyectosSeleccionados.length}</strong> proyectos 
                de un total de <strong>{projectsData.filter(p => p.puntuacionPares >= 70).length}</strong> propuestas elegibles 
                (puntuación ≥70 puntos).
              </p>
              
              <h3>Criterios Aplicados (según entrevista)</h3>
              <ul className="criteria-list">
                <li>✅ <strong>Evaluación por pares ciegos:</strong> Solo proyectos con ≥70 puntos</li>
                <li>✅ <strong>Sostenibilidad:</strong> Prioridad a proyectos alineados con la misión institucional</li>
                <li>✅ <strong>Eficiencia:</strong> Ratio beneficio/costo óptimo</li>
                <li>✅ <strong>Distribución equitativa:</strong> Máximo 40% del presupuesto por facultad</li>
                <li>✅ <strong>Impacto social:</strong> Considerado en el ordenamiento</li>
              </ul>

              <h3>Ventajas del Sistema Automatizado</h3>
              <p>
                La implementación de este software resuelve las principales problemáticas identificadas 
                en la entrevista con la Dirección de Investigación:
              </p>
              <ul className="benefits-list">
                <li>
                  <strong>⚡ Eficiencia temporal:</strong> Reducción drástica del tiempo de evaluación 
                  (de proceso manual a automático)
                </li>
                <li>
                  <strong>🎯 Objetividad:</strong> Criterios claros y consistentes aplicados a todos los proyectos
                </li>
                <li>
                  <strong>⚖️ Equidad:</strong> Garantiza distribución balanceada entre facultades
                </li>
                <li>
                  <strong>📊 Transparencia:</strong> Trazabilidad completa del proceso de selección
                </li>
                <li>
                  <strong>🌱 Alineación institucional:</strong> Prioriza ODS y sostenibilidad automáticamente
                </li>
              </ul>

              <p className="efficiency-note">
                ⚡ <strong>Complejidad del algoritmo:</strong> O(n log n) debido al ordenamiento inicial, 
                donde n es el número de proyectos. Esto garantiza eficiencia incluso con cientos de propuestas.
              </p>

              <div className="recommendation-box">
                <h3>💡 Recomendación</h3>
                <p>
                  Este prototipo demuestra la viabilidad de automatizar el proceso de selección. 
                  Se recomienda su integración con el sistema de gestión de formatos y ejecución 
                  financiera mencionado en la entrevista para crear una solución integral end-to-end.
                </p>
              </div>
            </div>
          </section>
        )}
      </main>

      <footer className="App-footer">
        <p>Proyecto Final - Estructura de Datos y Análisis de Algoritmos</p>
        <p>Docente: Jairo Martínez Banda | CECAR 2025</p>
        <p className="footer-note">
          Basado en entrevista con la Dirección de Investigación CECAR
        </p>
      </footer>
    </div>
  );
}

export default App;