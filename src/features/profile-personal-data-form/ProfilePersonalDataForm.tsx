import ProfileCircle from "@shared/assets/icons/user-circle.svg?react";
import {
  Button,
  DatePicker,
  FileUploader,
  Icon,
  Input,
  MultiSelect,
  OptionType,
  Textarea,
  Typography,
} from "@shared/ui";
import { FC, useCallback } from "react";
import { MultiValue, SingleValue } from "react-select";

import styles from "./ProfilePersonalDataForm.module.css";
import { ProfilePersonalDataFormProps } from "./types";

const readFilePreview = (file: File): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = () => resolve(String(reader.result ?? ""));
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });

export const ProfilePersonalDataForm: FC<ProfilePersonalDataFormProps> = ({
  value,
  errors,
  genderOptions,
  cityOptions,
  className = "",
  disabled = false,
  isSaveDisabled,
  saveMessage,
  onChange,
  onSubmit,
  onChangePasswordClick,
  isPasswordEditVisible = false,
  passwordValue = "",
  onPasswordValueChange,
}) => {
  const findOption = useCallback(
    (options: OptionType[], val: string) =>
      options.find((opt) => String(opt.value) === val) || null,
    [],
  );
  const maxSelectableDate = new Date();

  maxSelectableDate.setHours(23, 59, 59, 999);

  const handleSelectChange =
    (key: keyof typeof value) =>
    (selected: SingleValue<OptionType> | MultiValue<OptionType>) => {
      const single = selected as SingleValue<OptionType>;
      onChange({ [key]: String(single?.value ?? "") });
    };

  const handleAvatarSelect = async (file: File) => {
    if (!file) return;

    try {
      const preview = await readFilePreview(file);

      onChange({
        avatarFile: file,
        avatarPreview: preview,
      });
    } catch {
      onChange({
        avatarFile: file,
        avatarPreview: null,
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!disabled && !isSaveDisabled && onSubmit) {
      onSubmit();
    }
  };
  return (
    <div className={`${styles.card} ${className}`}>
      <form className={styles.layout} onSubmit={handleSubmit}>
        {/* Поля ввода */}
        <div className={styles.fieldsColumn}>
          <div className={`${styles.field}`}>
            <Input
              label="Почта"
              id="email"
              type="email"
              value={value.email}
              onChange={(e) => onChange({ email: e.target.value })}
              error={errors?.email}
              disabled={disabled}
              placeholder="example@mail.com"
              rightIcon={
                <Icon
                  name="Edit"
                  size="m"
                  color="var(--color-neutral-text-secondary)"
                />
              }
            />

            <Button
              type="button"
              className={styles.passwordLink}
              onClick={onChangePasswordClick}
              disabled={disabled}
              aria-disabled={disabled}
              variant="tertiary"
              size="small"
            >
              Изменить пароль
            </Button>

            {isPasswordEditVisible && (
              <Input
                label="Пароль"
                id="password"
                type="password"
                value={passwordValue}
                onValueChange={(nextPassword) =>
                  onPasswordValueChange?.(nextPassword)
                }
                disabled={disabled}
                placeholder="Введите пароль"
              />
            )}
          </div>
          <div className={styles.field}>
            <Input
              label="Имя"
              value={value.name}
              onChange={(e) => onChange({ name: e.target.value })}
              error={errors?.name}
              disabled={disabled}
              placeholder="Введите ваше имя"
              rightIcon={
                <Icon
                  name="Edit"
                  size="m"
                  color="var(--color-neutral-text-secondary)"
                />
              }
            />
          </div>

          <div className={styles.row}>
            <div className={styles.field}>
              <DatePicker
                id="birthDate"
                label="Дата рождения"
                value={value.birthDate}
                onChange={(date: Date | null) => onChange({ birthDate: date })}
                error={errors?.birthDate}
                disabled={disabled}
                maxDate={maxSelectableDate}
              />
            </div>

            <div className={styles.field}>
              <label htmlFor="gender" className={styles.label}>
                Пол
              </label>
              <MultiSelect
                inputId="gender"
                options={genderOptions}
                value={findOption(genderOptions, value.gender)}
                onChange={handleSelectChange("gender")}
                placeholder="Не указан"
                error={errors?.gender}
                isSearchable={false}
                isMulti={false}
                isDisabled={disabled}
              />
            </div>
          </div>

          <div className={styles.field}>
            <label htmlFor="city" className={styles.label}>
              Город
            </label>
            <MultiSelect
              inputId="city"
              options={cityOptions}
              value={findOption(cityOptions, value.city)}
              onChange={handleSelectChange("city")}
              placeholder="Не указан"
              error={errors?.city}
              isSearchable
              isClearable
              isMulti={false}
              isDisabled={disabled}
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="about" className={styles.label}>
              О себе
            </label>
            <div className={styles.fieldWithIcon}>
              <Textarea
                id="about"
                value={value.about}
                onChange={(e) => onChange({ about: e.target.value })}
                placeholder="Расскажите немного о себе"
                disabled={disabled}
                rows={5}
              />

              <Icon
                name="Edit"
                size="m"
                className={styles.fieldIcon}
                color="var(--color-neutral-text-secondary)"
              />
            </div>
          </div>

          <Button
            type="submit"
            variant="primary"
            className={styles.saveButton}
            disabled={disabled || isSaveDisabled}
          >
            Сохранить
          </Button>

          {saveMessage && (
            <Typography
              as="p"
              variant="caption"
              color="success"
              className={styles.saveMessage}
            >
              {saveMessage}
            </Typography>
          )}
        </div>

        {/* Аватар */}
        <div className={styles.avatarColumn}>
          <FileUploader
            accept="image/*"
            multiple={false}
            onFileSelect={handleAvatarSelect}
            disabled={disabled}
            ariaLabel="Изменить аватар"
          >
            <div className={styles.avatarContainer}>
              {value.avatarPreview ? (
                <img
                  src={value.avatarPreview}
                  alt="Аватар пользователя"
                  className={styles.avatarImage}
                />
              ) : (
                <ProfileCircle className={styles.avatarIcon} />
              )}
              <div className={styles.avatarEdit}>
                <Icon name="GalleryEdit" size="m" />
              </div>
            </div>
          </FileUploader>
        </div>
      </form>
    </div>
  );
};
