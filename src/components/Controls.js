import React from 'react';
import './Controls.css';

const Controls = ({ 
  onIniciar, 
  onSiguiente, 
  onAtras,
  onReiniciar, 
  onFinalizar,
  pasoActual, 
  totalPasos, 
  ejecutando,
  finalizado 
}) => {
  return (
    <div className="controls-container">
      <div className="controls-info">
        <div className="step-counter">
          <span className="step-label">Paso:</span>
          <span className="step-value">{pasoActual} / {totalPasos}</span>
        </div>
        
        <div className="algorithm-status">
          {!ejecutando && !finalizado && (
            <span className="status-badge waiting">⏸ Listo para iniciar</span>
          )}
          {ejecutando && !finalizado && (
            <span className="status-badge running">▶ En ejecución</span>
          )}
          {finalizado && (
            <span className="status-badge completed">✓ Completado</span>
          )}
        </div>
      </div>

      <div className="controls-buttons">
        {!ejecutando && (
          <button 
            className="btn btn-action"
            onClick={onIniciar}
            disabled={ejecutando || finalizado}
          >
            ▶ Iniciar Algoritmo
          </button>
        )}

        {ejecutando && !finalizado && pasoActual > 1 && (
          <button 
            className="btn btn-action"
            onClick={onAtras}
            disabled={pasoActual <= 1}
          >
            ◀ Atrás
          </button>
        )}

        {ejecutando && !finalizado && (
          <button 
            className="btn btn-action"
            onClick={onSiguiente}
            disabled={finalizado}
          >
            ▶ Siguiente
          </button>
        )}

        {ejecutando && !finalizado && pasoActual > 1 && (
          <button 
            className="btn btn-action"
            onClick={onFinalizar}
          >
            ⏩ Resultado Final
          </button>
        )}

        <button 
          className="btn btn-action"
          onClick={onReiniciar}
        >
          🔄 Reiniciar
        </button>
      </div>

      <div className="progress-indicator">
        <div className="progress-track">
          <div 
            className="progress-fill"
            style={{ width: `${(pasoActual / totalPasos) * 100}%` }}
          />
        </div>
        <span className="progress-text">
          {((pasoActual / totalPasos) * 100).toFixed(0)}% completado
        </span>
      </div>
    </div>
  );
};

export default Controls;