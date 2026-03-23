import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
// import store from './shared/store/store'
import { BrowserRouter } from "react-router-dom";

import { App } from "./app/app";

import { StoreProvider } from "@/app/providers/store";
import "@app/styles/index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <StoreProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </StoreProvider>
  </StrictMode>,
);