import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import store from './shared/store/store'

import { App } from "./app/app";

import "@app/styles/index.css";
import { Provider } from "react-redux";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Provider store={store}>
      <App /> 
    </Provider>
  </StrictMode>,
);
