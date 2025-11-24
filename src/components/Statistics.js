import React from 'react';
import './Statistics.css';
import { formatearMoneda } from '../utils/greedyAlgorithm';

const Statistics = ({ resultado, presupuestoTotal }) => {
  const porcentajeUtilizado = ((resultado.costoTotal / presupuestoTotal) * 100).toFixed(1);
  const roiTotal = resultado.costoTotal > 0 
    ? ((resultado.beneficioTotal / resultado.costoTotal) * 100).toFixed(1)
    : 0;

  return (
    <div className="statistics-container">
      <h2>📊 Estadísticas del Análisis</h2>
      
      <div className="stats-grid">
        <div className="stat-card primary">
          <div className="stat-icon">🎯</div>
          <div className="stat-content">
            <span className="stat-label">Proyectos Seleccionados</span>
            <span className="stat-value">{resultado.proyectosSeleccionados.length}</span>
          </div>
        </div>

        <div className="stat-card success">
          <div className="stat-icon">💰</div>
          <div className="stat-content">
            <span className="stat-label">Presupuesto Total</span>
            <span className="stat-value">{formatearMoneda(presupuestoTotal)}</span>
          </div>
        </div>

        <div className="stat-card danger">
          <div className="stat-icon">💸</div>
          <div className="stat-content">
            <span className="stat-label">Costo Total</span>
            <span className="stat-value">{formatearMoneda(resultado.costoTotal)}</span>
          </div>
        </div>

        <div className="stat-card warning">
          <div className="stat-icon">💵</div>
          <div className="stat-content">
            <span className="stat-label">Presupuesto Restante</span>
            <span className="stat-value">{formatearMoneda(resultado.presupuestoRestante)}</span>
          </div>
        </div>

        <div className="stat-card info">
          <div className="stat-icon">📈</div>
          <div className="stat-content">
            <span className="stat-label">Beneficio Total</span>
            <span className="stat-value">{formatearMoneda(resultado.beneficioTotal)}</span>
          </div>
        </div>

        <div className="stat-card purple">
          <div className="stat-icon">📊</div>
          <div className="stat-content">
            <span className="stat-label">ROI Total</span>
            <span className="stat-value">{roiTotal}%</span>
          </div>
        </div>
      </div>

      <div className="progress-section">
        <div className="progress-label">
          <span>Utilización del Presupuesto</span>
          <span className="progress-percentage">{porcentajeUtilizado}%</span>
        </div>
        <div className="progress-bar-container">
          <div 
            className="progress-bar-fill"
            style={{ width: `${porcentajeUtilizado}%` }}
          />
        </div>
      </div>

      {resultado.proyectosSeleccionados.length > 0 && (
        <div className="selected-projects-list">
          <h3>Proyectos Aprobados:</h3>
          <ul>
            {resultado.proyectosSeleccionados.map((proyecto, index) => (
              <li key={proyecto.id}>
                <span className="project-rank">#{index + 1}</span>
                <span className="project-list-name">{proyecto.nombre}</span>
                <span className="project-list-ratio">Ratio: {proyecto.ratio.toFixed(2)}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default Statistics;