import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./styles.css";

window.addEventListener("error", (event) => {
  document.getElementById("root").innerHTML = `<pre class="render-error">${event.message}</pre>`;
});

window.addEventListener("unhandledrejection", (event) => {
  document.getElementById("root").innerHTML = `<pre class="render-error">${event.reason?.message || event.reason}</pre>`;
});

try {
  createRoot(document.getElementById("root")).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
} catch (error) {
  document.getElementById("root").innerHTML = `<pre class="render-error">${error.message}</pre>`;
}
