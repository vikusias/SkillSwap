import { Button } from "@shared/ui/Button/Button";
import { Icon } from "@shared/ui/icon/Icon";
import { Input } from "@shared/ui/Input/Input";
import { Typography } from "@shared/ui/Typography/Typography";
import clsx from "clsx";
import { FormEvent } from "react";

import styles from "./RegistrationAccountStep.module.css";
import {
  RegistrationAccountStepProps,
  RegistrationAccountStepValue,
} from "./types";

const PASSWORD_HELPER_TEXT = "Пароль должен содержать не менее 8 знаков";
const PASSWORD_SUCCESS_TEXT = "Надежный";

const createPatchHandler =
  (
    key: keyof RegistrationAccountStepValue,
    onChange: RegistrationAccountStepProps["onChange"],
  ) =>
  (nextValue: string): void => {
    onChange({ [key]: nextValue });
  };

export const RegistrationAccountStep = ({
  value,
  errors,
  onChange,
  onNext,
  onGoogleClick,
  onAppleClick,
  disabled = false,
  className,
}: RegistrationAccountStepProps) => {
  const isPasswordValid = value.password.length >= 8;
  const passwordHelperText = isPasswordValid ? undefined : PASSWORD_HELPER_TEXT;

  const handleSubmit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    onNext();
  };

  return (
    <section className={clsx(styles.root, className)}>
      <form className={styles.form} onSubmit={handleSubmit}>
        <div className={styles.content}>
          <div className={styles.socials}>
            <Button
              type="button"
              variant="tertiary"
              size="full"
              className={styles.socialButton}
              leftIcon={<Icon name="Google" size="m" />}
              onClick={onGoogleClick}
              disabled={disabled}
            >
              Продолжить с Google
            </Button>

            <Button
              type="button"
              variant="tertiary"
              size="full"
              className={styles.socialButton}
              leftIcon={
                <Icon
                  name="Apple"
                  size="m"
                  color="var(--color-neutral-text-primary)"
                />
              }
              onClick={onAppleClick}
              disabled={disabled}
            >
              Продолжить с Apple
            </Button>
          </div>

          <div className={styles.divider} aria-label="или">
            <span className={styles.dividerLine} aria-hidden="true" />
            <Typography
              as="span"
              variant="body1"
              className={styles.dividerText}
            >
              или
            </Typography>
            <span className={styles.dividerLine} aria-hidden="true" />
          </div>

          <div className={styles.fields}>
            <Input
              label="Email"
              type="email"
              name="email"
              autoComplete="email"
              placeholder="Введите email"
              value={value.email}
              onValueChange={createPatchHandler("email", onChange)}
              error={errors?.email}
              disabled={disabled}
            />

            <div className={styles.passwordField}>
              <Input
                label="Пароль"
                type="password"
                name="password"
                autoComplete="new-password"
                placeholder="Придумайте надёжный пароль"
                value={value.password}
                onValueChange={createPatchHandler("password", onChange)}
                error={errors?.password}
                helperText={passwordHelperText}
                disabled={disabled}
              />

              {isPasswordValid && (
                <Typography
                  as="p"
                  variant="caption"
                  className={styles.passwordStatus}
                >
                  {PASSWORD_SUCCESS_TEXT}
                </Typography>
              )}
            </div>
          </div>
        </div>

        <Button
          type="submit"
          variant="primary"
          size="full"
          className={styles.nextButton}
          disabled={disabled}
        >
          Далее
        </Button>
      </form>
    </section>
  );
};
