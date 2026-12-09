import React, { Suspense } from "react";
import { createRoot } from "react-dom/client";
import "./style.css";

const RemoteApp = React.lazy(() => import("app2/RemoteApp"));

function App() {
  return (
    <main className="container">
      <h1>App1 - Host Application</h1>
      <p>This component is running in App1.</p>

      <section className="remote-box">
        <h2>Remote application area</h2>
        <Suspense fallback={<p>Loading App2...</p>}>
          <RemoteApp />
        </Suspense>
      </section>
    </main>
  );
}

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);