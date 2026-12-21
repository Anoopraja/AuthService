import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import { ToastProvider, ErrorBoundary } from "./components/feedback";
import "./styles/globals.css";
import "./styles/preview.css";
import "./styles/app.css";
createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ErrorBoundary>
      <ToastProvider>
        <App />
      </ToastProvider>
    </ErrorBoundary>
  </React.StrictMode>,
);
