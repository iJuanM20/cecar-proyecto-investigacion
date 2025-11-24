import React from 'react';
import './ProjectCard.css';
import { formatearMoneda } from '../utils/greedyAlgorithm';

const ProjectCard = ({ proyecto, estado, index }) => {
  const getEstadoClass = () => {
    if (estado === 'seleccionado') return 'project-card selected';
    if (estado === 'rechazado') return 'project-card rejected';
    if (estado === 'evaluando') return 'project-card evaluating';
    return 'project-card';
  };

  const ratio = (proyecto.beneficio / proyecto.costo).toFixed(2);
  
  // Acortar nombre de facultad para mejor visualización
  const facultadCorta = proyecto.facultad?.split(',')[0] || proyecto.facultad;

  return (
    <div className={getEstadoClass()}>
      <div className="project-header">
        <span className="project-number">#{index + 1}</span>
        <span className={`project-status ${estado}`}>
          {estado === 'seleccionado' && '✓ Seleccionado'}
          {estado === 'rechazado' && '✗ Rechazado'}
          {estado === 'evaluando' && '⏳ Evaluando'}
          {estado === 'pendiente' && '○ Pendiente'}
        </span>
      </div>
      
      <h3 className="project-name">{proyecto.nombre}</h3>
      <p className="project-description">{proyecto.descripcion}</p>
      
      <div className="project-details">
        <div className="detail-item">
          <span className="detail-label">Programa:</span>
          <span className="detail-value">{proyecto.programa}</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">Facultad:</span>
          <span className="detail-value detail-faculty">{facultadCorta}</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">Duración:</span>
          <span className="detail-value">{proyecto.duracion}</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">Investigador:</span>
          <span className="detail-value">{proyecto.investigadorPrincipal}</span>
        </div>
      </div>

      {/* Criterios de evaluación CECAR */}
      <div className="evaluation-criteria">
        <div className="criteria-item">
          <span className="criteria-label">Puntuación Pares:</span>
          <span className={`criteria-badge ${proyecto.puntuacionPares >= 70 ? 'eligible' : 'not-eligible'}`}>
            {proyecto.puntuacionPares} pts
            {proyecto.puntuacionPares >= 70 ? ' ✓' : ' ✗'}
          </span>
        </div>
        
        <div className="criteria-item">
          <span className="criteria-label">Sostenibilidad:</span>
          <span className={`criteria-badge ${proyecto.enfoqueSostenibilidad ? 'yes' : 'no'}`}>
            {proyecto.enfoqueSostenibilidad ? 'Sí ✓' : 'No'}
          </span>
        </div>
        
        <div className="criteria-item">
          <span className="criteria-label">Impacto Social:</span>
          <span className={`criteria-badge impact-${proyecto.impactoSocial?.toLowerCase().replace(' ', '-')}`}>
            {proyecto.impactoSocial}
          </span>
        </div>
      </div>

      {/* ODS */}
      {proyecto.ods && proyecto.ods.length > 0 && (
        <div className="ods-section">
          <span className="ods-label">🎯 ODS:</span>
          <div className="ods-tags">
            {proyecto.ods.map((ods, idx) => (
              <span key={idx} className="ods-tag" title={ods}>
                {ods.split(':')[0]}
              </span>
            ))}
          </div>
        </div>
      )}

      <div className="project-metrics">
        <div className="metric">
          <span className="metric-label">Costo</span>
          <span className="metric-value cost">{formatearMoneda(proyecto.costo)}</span>
        </div>
        <div className="metric">
          <span className="metric-label">Beneficio</span>
          <span className="metric-value benefit">{formatearMoneda(proyecto.beneficio)}</span>
        </div>
        <div className="metric highlight">
          <span className="metric-label">Ratio B/C</span>
          <span className="metric-value ratio">{ratio}</span>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;

// Estilos adicionales necesarios en ProjectCard.css:
/*
.evaluation-criteria {
  display: grid;
  grid-template-columns: 1fr;
  gap: 8px;
  margin: 15px 0;
  padding: 12px;
  background: #f8f9fa;
  border-radius: 8px;
}

.criteria-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.criteria-label {
  font-size: 0.85em;
  color: #666;
  font-weight: 500;
}

.criteria-badge {
  padding: 4px 12px;
  border-radius: 12px;
  font-size: 0.85em;
  font-weight: 600;
}

.criteria-badge.eligible {
  background: #d4edda;
  color: #155724;
}

.criteria-badge.not-eligible {
  background: #f8d7da;
  color: #721c24;
}

.criteria-badge.yes {
  background: var(--cecar-green);
  color: white;
}

.criteria-badge.no {
  background: #6c757d;
  color: white;
}

.criteria-badge.impact-muy-alto {
  background: #28a745;
  color: white;
}

.criteria-badge.impact-alto {
  background: #ffc107;
  color: #333;
}

.criteria-badge.impact-medio {
  background: #17a2b8;
  color: white;
}

.ods-section {
  margin: 12px 0;
  padding: 10px;
  background: #e3f2fd;
  border-radius: 8px;
  border-left: 3px solid #2196f3;
}

.ods-label {
  display: block;
  font-size: 0.85em;
  font-weight: 600;
  color: #1565c0;
  margin-bottom: 8px;
}

.ods-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.ods-tag {
  display: inline-block;
  padding: 4px 10px;
  background: #2196f3;
  color: white;
  border-radius: 12px;
  font-size: 0.75em;
  font-weight: 600;
}

.detail-faculty {
  font-size: 0.85em;
  color: var(--cecar-green);
}
*/