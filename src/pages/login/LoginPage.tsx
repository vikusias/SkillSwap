import { LoginForm } from "@features/login-form/LoginForm";
import LightBulbIllustration from "@shared/assets/icons/light-bulb.svg?react";
import { Typography } from "@shared/ui/Typography/Typography";
import { AuthShell } from "@widgets/auth-shell";

export const LoginPage = () => (
  <AuthShell
    header={
      <Typography variant="h2" color="primary">
        Вход
      </Typography>
    }
    asideIllustration={
      <div>
        <LightBulbIllustration />
      </div>
    }
    asideTitle="С возвращением в SkillSwap!"
    asideDescription="Обменивайтесь знаниями и навыками с другими людьми"
  >
    <LoginForm />
  </AuthShell>
);
