import { Button } from "@shared/ui/Button/Button";
import { FileUploader } from "@shared/ui/file-uploader";
import { Input } from "@shared/ui/Input/Input";
import { MultiSelect, OptionType } from "@shared/ui/multi-select";
import { FC, useCallback, useEffect } from "react";
import type { SingleValue, MultiValue } from "react-select";
import ProfileCircle from "@shared/assets/icons/user-circle.svg?react";
import AddIcon from "@shared/assets/icons/add.svg?react";
import CalendarIcon from "@shared/assets/icons/calendar.svg?react";

import styles from "./RegistrationProfileStep.module.css";
import { RegistrationProfileStepProps, Option } from "./type";

export const RegistrationProfileStep: FC<
  RegistrationProfileStepProps
> = ({
  value,
  onChange,
  onBack,
  onNext,
  genderOptions,
  cityOptions,
  categoryOptions,
  subcategoryOptions,
  disabled = false,
}) => {

  const findOption = useCallback(
    (options: Option[], val: string) =>
      options.find((opt) => String(opt.value) === val) || null,
    [],
  );

  const filteredSubcategoryOptions = subcategoryOptions.filter((sub) =>
    value.learnCategory.includes(sub.categoryId)
  );

  const hasCategories = value.learnCategory.length > 0;

  const handleSelectChange =
    (key: keyof typeof value) =>
    (selected: SingleValue<OptionType> | MultiValue<OptionType>) => {
      const single = selected as SingleValue<OptionType>;
      onChange({ [key]: String(single?.value ?? "") });
    };

  const handleMultiSelectChange =
    (key: keyof typeof value) =>
    (
      selected: SingleValue<OptionType> | MultiValue<OptionType>
    ) => {
      const multi = selected as MultiValue<OptionType>;

      onChange({
        [key]: multi.map((item) => String(item.value)),
      });
    };

  const handleAvatarSelect = (file: File) => {
    if (!file) return;

    const preview = URL.createObjectURL(file);

    onChange({
      avatarFile: file,
      avatarPreview: preview,
    });
  };

  useEffect(() => {
    return () => {
      if (value.avatarPreview) {
        URL.revokeObjectURL(value.avatarPreview);
      }
    };
  }, [value.avatarPreview]);

  return (
    <div className={styles.form}>
      <div className={styles.fields}>
        <div className={styles.avatarBlock}>
          <FileUploader
            accept="image/*"
            multiple={false}
            onFileSelect={handleAvatarSelect}
            disabled={disabled}
            className={styles.avatarUploader}
          >
            <div className={styles.avatar}>
              {value.avatarPreview ? (
                <img
                  src={value.avatarPreview}
                  alt="avatar preview"
                  className={styles.avatarImage}
                />
              ) : (
                <ProfileCircle className={styles.avatarIcon} />
              )}

              <div className={styles.avatarAdd}>
                <AddIcon />
              </div>
            </div>
          </FileUploader>
        </div>

        <div className={styles.field}>
          <Input
            id="name"
            label="Имя"
            value={value.name}
            onChange={(e) => onChange({ name: e.target.value })}
            placeholder="Введите ваше имя"
            disabled={disabled}
            className={styles.name}
          />
        </div>

        <div className={styles.row}>
          <div className={styles.field}>
            <div className={styles.inputWithIcon}>
              <Input
                id="birthDate"
                label="Дата рождения"
                value={value.birthDate}
                onChange={(e) => onChange({ birthDate: e.target.value })}
                placeholder="дд.мм.гггг"
                disabled={disabled}
              />

              <CalendarIcon className={styles.inputIcon} />
            </div>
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
            placeholder="Выберите город"
            isMulti={false}
            isDisabled={disabled}
          />
        </div>

        <div className={styles.field}>
          <label htmlFor="learnCategory" className={styles.label}>
            Категория навыка, которому хотите научиться
          </label>
          <MultiSelect
            inputId="learnCategory"
            options={categoryOptions}
            value={categoryOptions.filter((opt) =>
              value.learnCategory.includes(String(opt.value))
            )}
            onChange={handleMultiSelectChange("learnCategory")}
            placeholder="Выберите категорию"
            isMulti={true}
            isDisabled={disabled}
          />
        </div>

        <div className={styles.field}>
          {hasCategories && (
            <div className={styles.field}>
              <label htmlFor="learnSubcategory" className={styles.label}>
                Подкатегория навыка, которому хотите научиться
              </label>

              <MultiSelect
                inputId="learnSubcategory"
                options={filteredSubcategoryOptions}
                value={filteredSubcategoryOptions.filter((opt) =>
                  value.learnSubcategory.includes(String(opt.value))
                )}
                onChange={handleMultiSelectChange("learnSubcategory")}
                placeholder="Выберите подкатегорию"
                isMulti={true}
                isDisabled={disabled}
              />
            </div>
          )}
        </div>
      </div>

      <div className={styles.actions}>
        <Button variant="secondary" onClick={onBack} disabled={disabled}>
          Назад
        </Button>
        <Button variant="primary" onClick={onNext} disabled={disabled}>
          Продолжить
        </Button>
      </div>
    </div>
  );
};
