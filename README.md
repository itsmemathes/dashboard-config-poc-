## Dashboard Configuration POC (React.js)

### Overview
This project is a **configuration-driven dashboard** built with React.js.  
All dashboard widgets are rendered from a **JSON configuration**, not hardcoded JSX.  
It is designed as a **technical placement POC** to demonstrate clean React architecture and UI.

### Features
- **Professional dashboard layout**
  - Left sidebar, top header, and main content area.
  - Responsive and modern styling using plain CSS.
- **Configuration-based widgets**
  - Dashboard reads from `src/data/dashboardConfig.js`.
  - Each widget has: `id`, `type`, `title`, `data`.
- **Supported widget types**
  - **Card widget** – shows a key metric/value.
  - **Chart widget** – simple bar chart (no external chart library).
  - **Table widget** – static mock data table.
- **User actions**
  - Add a new widget by specifying `id`, `title`, and `type`.
  - Edit existing widget `title` and `type`.
  - Remove widgets from the dashboard.
  - Changes immediately update the configuration and the UI.
- **Code quality**
  - Functional components only.
  - React hooks (`useState`) for state management.
  - Components are small, reusable, and readable.

### Tech Stack
- **React 18** (functional components + hooks)
- **Webpack 5** for bundling
- **Babel** for transpilation (`@babel/preset-env`, `@babel/preset-react`)
- **Plain CSS** (`src/styles.css`) for styling and layout

### Project Structure
- `src/`
  - `components/`
    - `Sidebar.jsx`
    - `Header.jsx`
    - `WidgetRenderer.jsx`
    - `CardWidget.jsx`
    - `ChartWidget.jsx`
    - `TableWidget.jsx`
  - `data/`
    - `dashboardConfig.js`
  - `pages/`
    - `Dashboard.jsx`
  - `App.js`
  - `index.js`
  - `styles.css`

### How the Configuration Works
- The initial configuration lives in `src/data/dashboardConfig.js` as `initialDashboardConfig`.
- `Dashboard.jsx` keeps this configuration in local React state.
- When you **add/edit/remove** widgets via the form:
  - The state is updated.
  - The JSON preview on the left updates.
  - The live dashboard on the right re-renders from the updated config.
- `WidgetRenderer.jsx` receives a `widget` object and:
  - Switches on `widget.type` (`card`, `chart`, `table`).
  - Renders the corresponding widget component.

### Steps to Run the Project

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start the development server**
   ```bash
   npm start
   ```
   - This runs `webpack-dev-server` on `http://localhost:3000`.

3. **Open the app**
   - Visit `http://localhost:3000` in your browser.
   - You should see the dashboard with:
     - Sidebar on the left
     - Header on top
     - Configuration panel + Live dashboard.

4. **Build for production (optional)**
   ```bash
   npm run build
   ```
   - Outputs optimized assets into the `dist/` folder.

### How to Use (Step-by-Step)

1. **View existing widgets**
   - On the right panel, see the widgets rendered from the initial config.
   - On the left panel, scroll the JSON preview to inspect the underlying config.

2. **Edit an existing widget**
   - Click any widget card in the **Live Dashboard**.
   - The form on the left is populated with that widget’s `id`, `title`, and `type`.
   - Change `title` and/or `type`.
   - Click **“Update Widget”**.
   - Observe:
     - The UI changes instantly.
     - The JSON preview reflects the updated widget.

3. **Add a new widget**
   - In the form, set a **new unique** `Widget ID` (e.g. `card-2`).
   - Set a `Title`.
   - Choose a `Type` (`card`, `chart`, `table`).
   - Click **“Add Widget”**.
   - A new widget is appended to the dashboard with mock data suited to its type.

4. **Remove a widget**
   - Click a widget in the **Live Dashboard**.
   - Click the **“Remove”** action in its top-right.
   - The widget disappears from the dashboard and from the JSON preview.

### Notes
- All data is **mock/static**; there is **no backend**.
- The simple bar chart is implemented using basic HTML/CSS (no chart library).
- This POC focuses on:
  - Configuration-driven UI.
  - Clean React code.
  - Placement-ready visual polish.


