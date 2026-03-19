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
import { RegistrationSkillStepProps, Option } from "./type";

export const RegistrationSkillStep: FC<RegistrationSkillStepProps> = ({
  value,
  onChange,
  onBack,
  onNext,
  categoryOptions,
  subcategoryOptions,
  disabled = false,
}) => {
  // Поиск опции по значению
  const findOption = useCallback(
    (options: Option[], val: string) =>
      options.find((opt) => String(opt.value) === val) || null,
    [],
  );

  // Обработчики выбора категории и подкатегории
  const handleCategoryChange = (
    selected: SingleValue<OptionType> | MultiValue<OptionType>,
  ) => {
    const single = selected as SingleValue<OptionType>;
    onChange({ teachCategory: String(single?.value ?? "") });
  };

  const handleSubcategoryChange = (
    selected: SingleValue<OptionType> | MultiValue<OptionType>,
  ) => {
    const single = selected as SingleValue<OptionType>;
    onChange({ teachSubcategory: String(single?.value ?? "") });
  };

  return (
    <div className={styles.form}>
      <div className={styles.fields}>
        {/* Название навыка */}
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
            disabled={disabled}
          />
        </div>

        {/* Категория */}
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
            isMulti={false}
            isDisabled={disabled}
          />
        </div>

        {/* Подкатегория */}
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
            placeholder="Выберите подкатегорию навыка"
            isMulti={false}
            isDisabled={disabled}
          />
        </div>

        {/* Описание */}
        <div className={styles.field}>
          <Typography
            color="primary"
            as="label"
            className={styles.label}
            htmlFor="description"
          >
            Описаниe
          </Typography>
          <Textarea
            id="description"
            value={value.description}
            onChange={(e) => onChange({ description: e.target.value })}
            placeholder="Коротко опишите, чему можете научить"
            disabled={disabled}
          />
        </div>

        {/* Изображения */}
        <div className={styles.field}>
          <FileUploader
            multiple
            accept="image/*"
            onFilesSelect={(files) =>
              onChange({
                files: files.filter((f) => f.type.startsWith("image/")),
              })
            }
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
        </div>
      </div>

      {/* Кнопки */}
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
