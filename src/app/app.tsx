import { RegistrationPage } from "@pages";
import { NotFoundPage } from "@pages/not-found/NotFoundPage";
import { ServerErrorPage } from "@pages/server-error/ServerErrorPage";
import { Route, Routes } from "react-router-dom";

import "./styles/index.css";

export const App = () => (
  <>
    <Routes>
      <Route path="/" element={<div>Главная</div>} />
      <Route path="/register" element={<RegistrationPage />} />
      <Route path="/500" element={<ServerErrorPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  </>
);
