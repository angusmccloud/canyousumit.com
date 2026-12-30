import React from 'react';
import { createRoot } from 'react-dom/client';
import { CssBaseline } from "@mui/material";
import App from "./App";
import './index.css';
import './assets/fonts/Lucida-Console-Regular.ttf';

const rootElement = document.getElementById("root");
createRoot(rootElement).render(
  <>
    <CssBaseline />
    <App />
  </>
);