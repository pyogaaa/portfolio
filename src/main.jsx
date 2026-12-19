import { createRoot } from "react-dom/client";
import "./styles/index.css";
import App from "./App.jsx";

import { SettingsProvider } from "./context/SettingsContext";

createRoot(document.getElementById("root")).render(
    <SettingsProvider>
        <App />
    </SettingsProvider>
);