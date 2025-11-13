import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.tsx";
import { ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import theme from "./theme/theme.ts"; //el tema

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    {/* Aplicamos el tema rosa a toda la app */}
    <ThemeProvider theme={theme}>
      <CssBaseline /> {/* Resetea estilos y aplica el fondo del tema */}
      <App />
    </ThemeProvider>
  </React.StrictMode>
);