import React, { useState } from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import WidgetRenderer from "../components/WidgetRenderer";
import { initialDashboardConfig } from "../data/dashboardConfig";

/**
 * Dashboard page
 * --------------
 * - Owns the dashboard configuration state.
 * - Allows adding, removing, and editing widgets.
 * - Passes widget objects down to WidgetRenderer, which chooses the UI.
 */
const Dashboard = () => {
  const [config, setConfig] = useState(initialDashboardConfig);
  const [form, setForm] = useState({
    id: "",
    title: "",
    type: "card"
  });
  const [selectedId, setSelectedId] = useState("");

  const widgets = config.widgets;

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const resetForm = () => {
    setForm({
      id: "",
      title: "",
      type: "card"
    });
    setSelectedId("");
  };

  const handleSelectWidget = (id) => {
    setSelectedId(id);
    const existing = widgets.find((w) => w.id === id);
    if (existing) {
      setForm({
        id: existing.id,
        title: existing.title,
        type: existing.type
      });
    }
  };

  const buildMockDataForType = (type) => {
    if (type === "card") {
      return {
        value: 0,
        subtitle: "New card (mock data)"
      };
    }
    if (type === "chart") {
      return {
        labels: ["A", "B", "C", "D"],
        values: [5, 10, 7, 3]
      };
    }
    if (type === "table") {
      return {
        columns: ["Column 1", "Column 2"],
        rows: [
          ["Row 1", "Value"],
          ["Row 2", "Value"]
        ]
      };
    }
    return {};
  };

  const handleAddOrUpdate = (e) => {
    e.preventDefault();
    if (!form.id || !form.title || !form.type) return;

    const existingIndex = widgets.findIndex((w) => w.id === form.id);
    const nextWidgets = [...widgets];

    if (existingIndex >= 0) {
      // Update existing widget
      nextWidgets[existingIndex] = {
        ...nextWidgets[existingIndex],
        title: form.title,
        type: form.type,
        data:
          nextWidgets[existingIndex].type === form.type
            ? nextWidgets[existingIndex].data
            : buildMockDataForType(form.type)
      };
    } else {
      // Add new widget
      nextWidgets.push({
        id: form.id,
        title: form.title,
        type: form.type,
        data: buildMockDataForType(form.type)
      });
    }

    setConfig({ widgets: nextWidgets });
    resetForm();
  };

  const handleRemove = (id) => {
    const nextWidgets = widgets.filter((w) => w.id !== id);
    setConfig({ widgets: nextWidgets });
    if (selectedId === id) {
      resetForm();
    }
  };

  return (
    <div className="app-shell">
      <Sidebar />
      <div className="app-main">
        <Header />

        <main className="main-content">
          <section className="config-panel">
            <h2>Widget Configuration</h2>
            <p className="config-description">
              This panel edits the underlying JSON configuration. The dashboard
              on the right is rendered dynamically from that config.
            </p>

            <p className="config-hint">
              Click a widget on the right to load it for editing here. Change the
              title or type, then update or delete it.
            </p>

            <form className="config-form" onSubmit={handleAddOrUpdate}>
              <div className="form-row">
                <label htmlFor="id">Widget ID</label>
                <input
                  id="id"
                  name="id"
                  value={form.id}
                  onChange={handleFormChange}
                  placeholder="e.g. card-2"
                />
              </div>
              <div className="form-row">
                <label htmlFor="title">Title</label>
                <input
                  id="title"
                  name="title"
                  value={form.title}
                  onChange={handleFormChange}
                  placeholder="Widget title"
                />
              </div>
              <div className="form-row">
                <label htmlFor="type">Type</label>
                <select
                  id="type"
                  name="type"
                  value={form.type}
                  onChange={handleFormChange}
                >
                  <option value="card">Card</option>
                  <option value="chart">Chart</option>
                  <option value="table">Table</option>
                </select>
              </div>

              <div className="form-actions">
                <button type="submit" className="btn primary">
                  {widgets.some((w) => w.id === form.id)
                    ? "Update Widget"
                    : "Add Widget"}
                </button>
                <button
                  type="button"
                  className="btn"
                  onClick={resetForm}
                >
                  Clear
                </button>
                {widgets.some((w) => w.id === form.id) && (
                  <button
                    type="button"
                    className="btn danger"
                    onClick={() => handleRemove(form.id)}
                  >
                    Delete Widget
                  </button>
                )}
              </div>
            </form>

            <div className="preview-panel">
              <div className="preview-header">
                <h3>Widget Type Preview</h3>
                <span className="preview-badge">{form.type}</span>
              </div>
              <div className="preview-body">
                <WidgetRenderer
                  widget={{
                    id: "preview",
                    type: form.type,
                    title: form.title || "Preview " + form.type,
                    data: buildMockDataForType(form.type)
                  }}
                />
              </div>
            </div>

            <div className="config-json-preview">
              <h3>Current Configuration (JSON)</h3>
              <pre>{JSON.stringify(config, null, 2)}</pre>
            </div>
          </section>

          <section className="widgets-panel">
            <div className="widgets-header">
              <h2>Live Dashboard</h2>
              <p className="widgets-subtitle">
                Select a widget to edit or remove it. All UI comes from the JSON
                configuration.
              </p>
            </div>

            <div className="widgets-grid">
              {widgets.map((widget) => (
                <div
                  key={widget.id}
                  className={`widget-shell ${
                    selectedId === widget.id ? "selected" : ""
                  }`}
                  onClick={() => handleSelectWidget(widget.id)}
                >
                  <div className="widget-shell-actions">
                    <span className="widget-shell-id">{widget.id}</span>
                    <button
                      type="button"
                      className="btn link"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleRemove(widget.id);
                      }}
                    >
                      Remove
                    </button>
                  </div>
                  <WidgetRenderer widget={widget} />
                </div>
              ))}

              {widgets.length === 0 && (
                <div className="widgets-empty">
                  No widgets configured. Use the form on the left to add one.
                </div>
              )}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;


