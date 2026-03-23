import AddIcon from "@shared/assets/icons/add.svg?react";
import ProfileCircle from "@shared/assets/icons/user-circle.svg?react";
import { Button } from "@shared/ui/Button/Button";
import { DatePicker } from "@shared/ui/date-picker";
import { FileUploader } from "@shared/ui/file-uploader";
import { Input } from "@shared/ui/Input/Input";
import { MultiSelect, OptionType } from "@shared/ui/multi-select";
import { FC, useCallback } from "react";
import type { SingleValue, MultiValue } from "react-select";

import styles from "./RegistrationProfileStep.module.css";
import { RegistrationProfileStepProps, Option } from "./type";

const readFilePreview = (file: File): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = () => resolve(String(reader.result ?? ""));
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });

export const RegistrationProfileStep: FC<RegistrationProfileStepProps> = ({
  value,
  errors,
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
    value.learnCategory.includes(sub.categoryId),
  );
  const maxSelectableDate = new Date();

  maxSelectableDate.setHours(23, 59, 59, 999);

  const hasCategories = value.learnCategory.length > 0;
  const isLearnSubcategoryDisabled = disabled || !hasCategories;

  const handleSelectChange =
    (key: keyof typeof value) =>
    (selected: SingleValue<OptionType> | MultiValue<OptionType>) => {
      const single = selected as SingleValue<OptionType>;
      onChange({ [key]: String(single?.value ?? "") });
    };

  const handleMultiSelectChange =
    (key: keyof typeof value) =>
    (selected: SingleValue<OptionType> | MultiValue<OptionType>) => {
      const multi = selected as MultiValue<OptionType>;
      const nextValues = multi.map((item) => String(item.value));

      if (key === "learnCategory") {
        const nextSubcategories = value.learnSubcategory.filter((item) =>
          subcategoryOptions.some(
            (option) =>
              option.value === item && nextValues.includes(option.categoryId),
          ),
        );

        onChange({
          learnCategory: nextValues,
          learnSubcategory: nextSubcategories,
        });
        return;
      }

      onChange({
        [key]: nextValues,
      });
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
            error={errors?.name}
            disabled={disabled}
            className={styles.name}
          />
        </div>

        <div className={styles.row}>
          <div className={styles.field}>
            <DatePicker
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
          <label htmlFor="learnCategory" className={styles.label}>
            Категория навыка, которому хотите научиться
          </label>
          <MultiSelect
            inputId="learnCategory"
            options={categoryOptions}
            value={categoryOptions.filter((opt) =>
              value.learnCategory.includes(String(opt.value)),
            )}
            onChange={handleMultiSelectChange("learnCategory")}
            placeholder="Выберите категорию"
            error={errors?.learnCategory}
            isSearchable={false}
            isMulti={true}
            isDisabled={disabled}
          />
        </div>

        <div className={styles.field}>
          <label htmlFor="learnSubcategory" className={styles.label}>
            Подкатегория навыка, которому хотите научиться
          </label>

          <MultiSelect
            inputId="learnSubcategory"
            options={filteredSubcategoryOptions}
            value={filteredSubcategoryOptions.filter((opt) =>
              value.learnSubcategory.includes(String(opt.value)),
            )}
            onChange={handleMultiSelectChange("learnSubcategory")}
            placeholder={
              hasCategories
                ? "Выберите подкатегорию"
                : "Сначала выберите категорию"
            }
            error={errors?.learnSubcategory}
            isSearchable={false}
            isMulti={true}
            isDisabled={isLearnSubcategoryDisabled}
          />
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
