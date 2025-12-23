import React from "react";
import CardWidget from "./CardWidget";
import ChartWidget from "./ChartWidget";
import TableWidget from "./TableWidget";

/**
 * WidgetRenderer
 * --------------
 * Receives a widget config object and renders the appropriate widget type.
 * This is the single place where widget mapping logic lives.
 */
const WidgetRenderer = ({ widget }) => {
  if (!widget) return null;

  const commonProps = {
    title: widget.title,
    data: widget.data
  };

  switch (widget.type) {
    case "card":
      return <CardWidget {...commonProps} />;
    case "chart":
      return <ChartWidget {...commonProps} />;
    case "table":
      return <TableWidget {...commonProps} />;
    default:
      return (
        <div className="widget unknown-widget">
          <h3 className="widget-title">{widget.title}</h3>
          <p>Unknown widget type: {widget.type}</p>
        </div>
      );
  }
};

export default WidgetRenderer;


