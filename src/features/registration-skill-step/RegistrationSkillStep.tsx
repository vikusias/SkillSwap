import { Button } from "@shared/ui/Button/Button";
import { FileUploader } from "@shared/ui/file-uploader";
import { Icon } from "@shared/ui/icon/Icon";
import { Input } from "@shared/ui/Input/Input";
import { MultiSelect, OptionType } from "@shared/ui/multi-select";
import { Textarea } from "@shared/ui/Textarea";
import { Typography } from "@shared/ui/Typography/Typography";
import { FC, useCallback } from "react";
import type { SingleValue, MultiValue } from "react-select";

import styles from "./RegistrationSkillStep.module.css";
import { RegistrationSkillStepProps, Option, SubcategoryOption } from "./type";

const getFileKey = (file: File): string =>
  `${file.name}-${file.size}-${file.lastModified}-${file.type}`;

const mergeFiles = (currentFiles: File[], nextFiles: File[]): File[] => {
  const mergedFiles = new Map(
    currentFiles.map((file) => [getFileKey(file), file] as const),
  );

  nextFiles.forEach((file) => {
    mergedFiles.set(getFileKey(file), file);
  });

  return Array.from(mergedFiles.values());
};

export const RegistrationSkillStep: FC<RegistrationSkillStepProps> = ({
  value,
  errors,
  onChange,
  onBack,
  onNext,
  nextLabel = "Продолжить",
  categoryOptions,
  subcategoryOptions,
  disabled = false,
}) => {
  const findOption = useCallback(
    (options: Option[] | SubcategoryOption[], val: string) =>
      options.find((opt) => String(opt.value) === val) || null,
    [],
  );

  const isSubcategoryDisabled = disabled || !value.teachCategory;

  const handleCategoryChange = (
    selected: SingleValue<OptionType> | MultiValue<OptionType>,
  ) => {
    const single = selected as SingleValue<OptionType>;
    const nextCategory = String(single?.value ?? "");

    if (nextCategory === value.teachCategory) {
      onChange({ teachCategory: nextCategory });
      return;
    }

    onChange({
      teachCategory: nextCategory,
      teachSubcategory: "",
    });
  };

  const handleSubcategoryChange = (
    selected: SingleValue<OptionType> | MultiValue<OptionType>,
  ) => {
    const single = selected as SingleValue<OptionType>;
    onChange({ teachSubcategory: String(single?.value ?? "") });
  };

  const handleFilesSelect = (files: File[]) => {
    const imageFiles = files.filter((file) => file.type.startsWith("image/"));

    if (imageFiles.length === 0) {
      return;
    }

    onChange({
      files: mergeFiles(value.files, imageFiles),
    });
  };

  return (
    <div className={styles.form}>
      <div className={styles.fields}>
        <div className={styles.field}>
          <Typography
            color="primary"
            as="label"
            className={styles.label}
            htmlFor="skillName"
          >
            Название навыка
          </Typography>
          <Input
            id="skillName"
            value={value.skillName}
            onChange={(e) => onChange({ skillName: e.target.value })}
            placeholder="Введите название вашего навыка"
            error={errors?.skillName}
            disabled={disabled}
          />
        </div>

        <div className={styles.field}>
          <Typography
            color="primary"
            as="label"
            className={styles.label}
            htmlFor="category"
          >
            Категория навыка
          </Typography>
          <MultiSelect
            inputId="category"
            options={categoryOptions}
            value={findOption(categoryOptions, value.teachCategory)}
            onChange={(selected) => handleCategoryChange(selected)}
            placeholder="Выберите категорию навыка"
            error={errors?.teachCategory}
            isMulti={false}
            isDisabled={disabled}
          />
        </div>

        <div className={styles.field}>
          <Typography
            color="primary"
            as="label"
            className={styles.label}
            htmlFor="subcategory"
          >
            Подкатегория навыка
          </Typography>
          <MultiSelect
            inputId="subcategory"
            options={subcategoryOptions}
            value={findOption(subcategoryOptions, value.teachSubcategory)}
            onChange={(selected) => handleSubcategoryChange(selected)}
            placeholder={
              value.teachCategory
                ? "Выберите подкатегорию навыка"
                : "Сначала выберите категорию навыка"
            }
            error={errors?.teachSubcategory}
            isMulti={false}
            isDisabled={isSubcategoryDisabled}
          />
        </div>

        <div className={styles.field}>
          <Typography
            color="primary"
            as="label"
            className={styles.label}
            htmlFor="description"
          >
            Описание
          </Typography>
          <Textarea
            id="description"
            value={value.description}
            onChange={(e) => onChange({ description: e.target.value })}
            placeholder="Коротко опишите, чему можете научить"
            error={errors?.description}
            disabled={disabled}
          />
        </div>

        <div className={styles.field}>
          <FileUploader
            multiple
            accept="image/*"
            ariaLabel="Загрузить изображения навыка"
            onFilesSelect={handleFilesSelect}
            disabled={disabled}
            className={styles.fileUploader}
          >
            <div className={styles.dropZone}>
              <Typography color="secondary" as="p">
                Перетащите или выберите изображения навыка
              </Typography>

              <div className={styles.dropText}>
                <Icon name="GalleryAdd" size="m" />
                <Typography color="secondary" as="span" className={styles.link}>
                  Выбрать изображения
                </Typography>
              </div>
            </div>
          </FileUploader>

          {value.files.length > 0 && (
            <div className={styles.fileSummary}>
              <Typography as="p" variant="caption" className={styles.fileCount}>
                Выбрано файлов: {value.files.length}
              </Typography>

              <ul className={styles.fileList}>
                {value.files.map((file) => (
                  <li
                    key={getFileKey(file)}
                    className={styles.fileItem}
                    title={file.name}
                  >
                    {file.name}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      <div className={styles.actions}>
        <Button variant="secondary" onClick={onBack} disabled={disabled}>
          Назад
        </Button>
        <Button variant="primary" onClick={onNext} disabled={disabled}>
          {nextLabel}
        </Button>
      </div>
    </div>
  );
};
