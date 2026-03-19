import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import { App } from "./app/app";

import { StoreProvider } from "@/app/providers/store";
import "@app/styles/index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <StoreProvider>
      <App />
    </StoreProvider>
  </StrictMode>,
);
