import { NotFoundPage } from "@pages/not-found/NotFoundPage";
import { ServerErrorPage } from "@pages/server-error/ServerErrorPage";
import { Route, Routes } from "react-router-dom";
import "./styles/index.css";
import { RegistrationProfileStep, RegistrationProfileStepValue } from "@features/registration-profile-step";
import { useState } from "react";
import { genderOptions } from "@features/registration-profile-step/gender";
import { cityOptions } from "@features/registration-profile-step/cities";
import { categoryOptions } from "@features/registration-profile-step/category";
import { subcategoryOptions } from "@features/registration-profile-step/subcategory";

// --- initial state ---
const initialValue: RegistrationProfileStepValue = {
  avatarFile: null,
  avatarPreview: null,
  name: "",
  birthDate: "",
  gender: "",
  city: "",
  learnCategory: [],
  learnSubcategory: [],
};

const TestPage = () => {
  const [value, setValue] = useState(initialValue);

  const handleChange = (patch: Partial<RegistrationProfileStepValue>) => {
    setValue((prev) => ({ ...prev, ...patch }));
  };

  return (
    <div style={{ padding: 40 }}>
      <RegistrationProfileStep
        value={value}
        onChange={handleChange}
        onBack={() => console.log("back")}
        onNext={() => console.log("next", value)}
        genderOptions={genderOptions}
        cityOptions={cityOptions}
        categoryOptions={categoryOptions}
        subcategoryOptions={subcategoryOptions}
      />
    </div>
  );
};

import Header from "../widgets/header";

export const App = () => (
  <Routes>
    <Route path="/" element={<TestPage />} />
    <Route path="/500" element={<ServerErrorPage />} />
    <Route path="*" element={<NotFoundPage />} />
  </Routes>
);
