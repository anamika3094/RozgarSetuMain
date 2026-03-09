import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { EasyModeProvider } from "./context/EasyModeContext";
import { LanguageProvider } from "./context/LanguageContext";
import App from "./App";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <LanguageProvider>
      <EasyModeProvider>
        <App />
      </EasyModeProvider>
    </LanguageProvider>
  </BrowserRouter>
);
