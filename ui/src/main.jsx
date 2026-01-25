import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { NotificationProvider } from "./components/helpers/NotificationContext.jsx";
import { UpdateProvider } from "./components/helpers/UpdateContext.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <UpdateProvider>
      <NotificationProvider>
        <App />
      </NotificationProvider>
    </UpdateProvider>
  </StrictMode>
);
