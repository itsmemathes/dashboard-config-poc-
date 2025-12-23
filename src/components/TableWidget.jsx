import React from "react";

const TableWidget = ({ title, data }) => {
  const columns = data?.columns || [];
  const rows = data?.rows || [];

  return (
    <div className="widget table-widget">
      <h3 className="widget-title">{title}</h3>
      <div className="table-container">
        <table>
          <thead>
            <tr>
              {columns.map((col) => (
                <th key={col}>{col}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, idx) => (
              <tr key={idx}>
                {row.map((cell, cIdx) => (
                  <td key={cIdx}>{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TableWidget;


