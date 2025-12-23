import React from "react";

// Simple bar chart using plain divs (no external chart library needed for POC)
const ChartWidget = ({ title, data }) => {
  const values = data?.values || [];
  const labels = data?.labels || [];
  const max = Math.max(...values, 1);

  return (
    <div className="widget chart-widget">
      <h3 className="widget-title">{title}</h3>
      <div className="chart-bars">
        {values.map((val, idx) => {
          const height = (val / max) * 100;
          return (
            <div key={idx} className="chart-bar-wrapper">
              <div
                className="chart-bar"
                style={{ height: `${height}%` }}
                title={String(val)}
              />
              <span className="chart-label">
                {labels[idx] ?? idx + 1}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ChartWidget;


