// Initial dashboard configuration.
// This file drives which widgets appear on the dashboard.

export const initialDashboardConfig = {
  widgets: [
    {
      id: "card-1",
      type: "card",
      title: "Total Users",
      data: {
        value: 1280,
        subtitle: "Active this month"
      }
    },
    {
      id: "chart-1",
      type: "chart",
      title: "Weekly Signups",
      data: {
        labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
        values: [12, 19, 3, 5, 2, 3, 9]
      }
    },
    {
      id: "table-1",
      type: "table",
      title: "Top Performing Plans",
      data: {
        columns: ["Plan", "Users", "MRR"],
        rows: [
          ["Pro", "540", "$27,000"],
          ["Business", "320", "$19,200"],
          ["Starter", "420", "$8,400"]
        ]
      }
    }
  ]
};


