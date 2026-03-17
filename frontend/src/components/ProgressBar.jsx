import React from 'react';
import './ProgressBar.css';

const ProgressBar = ({ progress, total, percentage }) => {
  // Allow passing a pre-computed percentage, or derive it from progress/total.
  const pct = typeof percentage === 'number'
    ? Math.max(0, Math.min(100, percentage))
    : (total > 0 ? Math.max(0, Math.min(100, (progress / total) * 100)) : 0);

  return (
    <div className="progress-bar-container">
      <div className="progress-bar">
        <div
          className="progress-bar-fill"
          style={{ width: `${pct}%` }}
        >
          <span className="progress-bar-percentage">{Math.round(pct)}%</span>
        </div>
      </div>
      {typeof progress === 'number' && typeof total === 'number' && (
        <div className="progress-text">
          {progress.toFixed(1)} / {total.toFixed(1)}
        </div>
      )}
    </div>
  );
};

export default ProgressBar;
