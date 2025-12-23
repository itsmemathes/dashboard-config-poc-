import React from "react";

const CardWidget = ({ title, data }) => {
  return (
    <div className="widget card-widget">
      <h3 className="widget-title">{title}</h3>
      <div className="card-value">{data?.value}</div>
      {data?.subtitle && <div className="card-subtitle">{data.subtitle}</div>}
    </div>
  );
};

export default CardWidget;


