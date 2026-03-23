import { Button } from "@shared/ui/Button/Button";
import { Icon } from "@shared/ui/icon/Icon";
import { Input } from "@shared/ui/Input/Input";
import { Typography } from "@shared/ui/Typography/Typography";
import { useState, FormEvent } from "react";
import { Link } from "react-router-dom";

import styles from "./LoginForm.module.css";

export const LoginForm = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      if (password !== "12345") {
        setError(
          "Email или пароль введён неверно. Пожалуйста проверьте правильность введённых данных",
        );
      }
    }, 1000);
  };

  return (
    <div className={styles.page}>
      {/* Соц.сетит */}
      <div className={styles.socials}>
        <Button
          type="button"
          variant="tertiary"
          size="full"
          className={styles.socialButton}
          leftIcon={<Icon name="Google" size="m" />}
        >
          Продолжить с Google
        </Button>

        <Button
          type="button"
          variant="tertiary"
          size="full"
          className={styles.socialButton}
          leftIcon={<Icon name="Apple" size="m" />}
        >
          Продолжить с Apple
        </Button>
      </div>

      <div className={styles.divider}>
        <span className={styles.dividerLine} />
        <Typography variant="body1" color="primary">
          или
        </Typography>
        <span className={styles.dividerLine} />
      </div>

      {/* Форма */}
      <form onSubmit={handleSubmit}>
        <div className={styles.fields}>
          <Input
            label="Email"
            placeholder="Введите email"
            type="email"
            value={email}
            onValueChange={(val) => {
              setEmail(val);
              if (error) setError(null);
            }}
            error={Boolean(error)}
            required
            clearable
          />

          <Input
            label="Пароль"
            placeholder="Введите ваш пароль"
            type="password"
            value={password}
            onValueChange={(val) => {
              setPassword(val);
              if (error) setError(null);
            }}
            error={Boolean(error)}
            required
          />
        </div>

        {/* Ошибка */}
        {error && (
          <div className={styles.errorContainer}>
            <Typography variant="caption" color="error">
              {error}
            </Typography>
          </div>
        )}

        <Button
          type="submit"
          variant="primary"
          size="full"
          isLoading={isLoading}
          className={styles.submitBtn}
        >
          Войти
        </Button>

        <div className={styles.registerBtn}>
          <Typography variant="body1" color="success">
            <Link to="/register" className={styles.link}>
              Зарегистрироваться
            </Link>
          </Typography>
        </div>
      </form>
    </div>
  );
};
