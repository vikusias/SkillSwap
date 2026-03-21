import { FiltersContainer, RadioGroupUI, Typography } from "@shared/ui";
import { Checkbox } from "@shared/ui/Checkbox/Checkbox";
import { Collapse } from "@shared/ui/Collapse";
import { FC } from "react";

import data from "./categories.json";
import cities from "./city.json";
import styles from "./FilterSidebar.module.css";

// Вспомогательные типы пока будут определены здесь
type ModeFilter = "all" | "wantToLearn" | "canTeach";
type ModeFilterPresenter = "Все" | "Хочу научиться" | "Могу научить";
type GenderFilter = "Мужской" | "Женский" | null;

// Получаемые фильтры
type Filters = {
  mode: ModeFilter;
  gender: GenderFilter;
  city: string[];
  skillIds: string[];
};

// Пропсы элемента
type FilterSidebarProps = {
  filters: Filters;
  onModeChange: (mode: Filters["mode"]) => void;
  onGenderChange: (gender: Filters["gender"]) => void;
  onCityChange: (city: string) => void;
  onSkillToggle: (skillId: string) => void;
  onReset: () => void;
};

// Вспомогательные функции для конвертации представления фильтров mode в UI
// компоненте в тип ModeFilter и обратно
// Так же понадобится для работы с ActiveFiltersBar
const convertToPresenter = (mode: ModeFilter): ModeFilterPresenter => {
  switch (mode) {
    case "all":
      return "Все";
    case "wantToLearn":
      return "Хочу научиться";
    case "canTeach":
      return "Могу научить";
  }
};

const convertToModel = (mode: ModeFilterPresenter): ModeFilter => {
  switch (mode) {
    case "Все":
      return "all";
    case "Хочу научиться":
      return "wantToLearn";
    case "Могу научить":
      return "canTeach";
  }
};

export const FilterSidebar: FC<FilterSidebarProps> = ({
  filters,
  onModeChange,
  onGenderChange,
  onCityChange,
  onSkillToggle,
  onReset,
}) => {
  // Каждые обработчик управляет отображением фильтров и передает
  // соответствуюющий коллбэк из пропсов
  // Как только нужные фильтры будут приходить из родительского компонента, можно будет отредактировать
  const toggleMode = (option: ModeFilterPresenter) => {
    const mode = convertToModel(option);

    onModeChange(mode);
  };

  const toggleGender = (option: "Мужской" | "Женский" | "Не имеет значения") =>
    onGenderChange(option === "Не имеет значения" ? null : option);

  const skillsHandler = (checked: boolean, id: string) => onSkillToggle(id);

  const citiesHandler = (checked: boolean, name: string) => onCityChange(name);

  // Эту функцию можно будет убрать в утилиты, потому что может быть полезна для работы
  // с ActiveFiltersBar
  const getActiveFilters = () => {
    let i = 0;
    const activeFilters = [];

    if (filters.mode !== "all") {
      activeFilters.push({
        id: String(++i),
        label: convertToPresenter(filters.mode),
        onRemove: () => {
          toggleMode("Все");
        },
      });
    }

    if (filters.gender) {
      activeFilters.push({
        id: String(++i),
        label: filters.gender,
        onRemove: () => {
          toggleGender("Не имеет значения");
        },
      });
    }

    if (filters.city.length > 0) {
      filters.city.forEach((city) => {
        activeFilters.push({
          id: String(++i),
          label: city,
          onRemove: () => {
            citiesHandler(false, city);
          },
        });
      });
    }

    if (filters.skillIds.length > 0) {
      filters.skillIds.forEach((skillId) => {
        data?.forEach((item) => {
          item.subCategories.forEach((subItem) => {
            if (subItem.id === skillId) {
              activeFilters.push({
                id: String(++i),
                label: subItem.name,
                onRemove: () => {
                  skillsHandler(false, skillId);
                },
              });
            }
          });
        });
      });
    }

    return activeFilters;
  };

  return (
    <FiltersContainer
      title="Фильтры"
      activeFilters={getActiveFilters()}
      onReset={() => onReset()}
    >
      <div className={styles.contentContainer}>
        <div className={styles.section}>
          <RadioGroupUI
            name="mode"
            options={["Все", "Хочу научиться", "Могу научить"]}
            selected={convertToPresenter(filters.mode)}
            onChange={(option) => toggleMode(option as ModeFilterPresenter)}
          />
        </div>

        <div className={styles.section}>
          <Typography className={styles.title} as="h3" bold={true} variant="h3">
            Навыки
          </Typography>
          {data?.map((item) => (
            <Collapse key={item.id} title={item.name} arrow={true}>
              {item.subCategories.map((subItem) => (
                <Checkbox
                  key={subItem.id}
                  label={subItem.name}
                  isChecked={filters.skillIds.includes(subItem.id)}
                  onChange={(checked: boolean) =>
                    skillsHandler(checked, subItem.id)
                  }
                />
              ))}
            </Collapse>
          ))}
        </div>

        <div className={styles.section}>
          <Typography className={styles.title} as="h3" bold={true} variant="h3">
            Пол автора
          </Typography>
          <RadioGroupUI
            name="gender"
            options={["Мужской", "Женский", "Не имеет значения"]}
            selected={filters.gender ? filters.gender : "Не имеет значения"}
            onChange={(option) =>
              toggleGender(
                option as "Мужской" | "Женский" | "Не имеет значения",
              )
            }
          />
        </div>

        <div className={styles.section}>
          <Typography className={styles.title} as="h3" bold={true} variant="h3">
            Города
          </Typography>
          {cities?.map(
            (city, index) =>
              index < 5 && (
                <Checkbox
                  key={city.id}
                  label={city.name}
                  isChecked={filters.city?.includes(city.name)}
                  onChange={(checked: boolean) =>
                    citiesHandler(checked, city.name)
                  }
                  className={styles.margin}
                />
              ),
          )}
          <Collapse variant="disappearing" title="Все города" arrow={true}>
            {cities?.map(
              (city, index) =>
                index >= 5 && (
                  <Checkbox
                    key={city.id}
                    label={city.name}
                    isChecked={filters.city?.includes(city.name)}
                    onChange={(checked: boolean) =>
                      citiesHandler(checked, city.name)
                    }
                  />
                ),
            )}
          </Collapse>
        </div>
      </div>
    </FiltersContainer>
  );
};
