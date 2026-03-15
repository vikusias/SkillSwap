import { Icon } from "@shared/ui/icon/Icon";
import React from "react";
import Select, {
  components,
  ValueContainerProps,
  OptionProps,
  DropdownIndicatorProps,
} from "react-select";

import styles from "./MultiSelect.module.css";
import { OptionType, MultiSelectProps } from "./type";

// Стрелка: меняется в зависимости от состояния меню
const DropdownIndicator = (
  props: DropdownIndicatorProps<OptionType, boolean>,
) => (
  <components.DropdownIndicator {...props}>
    <Icon
      name={props.selectProps.menuIsOpen ? "ChevronUp" : "ChevronDown"}
      size="m"
    />
  </components.DropdownIndicator>
);

// Опция с иконкой для множественного выбора
const MultiOption = (props: OptionProps<OptionType, boolean>) => (
  <components.Option {...props} className={styles.option}>
    <Icon
      name={props.isSelected ? "CheckboxRemove" : "CheckboxEmpty"}
      size="s"
      className={styles.optionIcon}
    />
    <span className={styles.optionLabel}>{props.data.label}</span>
  </components.Option>
);

// Контейнер значений со счётчиком (для множественного выбора)
const ValueContainer = ({
  children,
  ...props
}: ValueContainerProps<OptionType, boolean>) => {
  const { getValue, selectProps } = props;
  const count = getValue().length;

  // Для множественного выбора
  if (selectProps.isMulti && count > 0) {
    // Находим Input для поиска
    const inputChild = React.Children.toArray(children).find(
      (child) =>
        React.isValidElement(child) &&
        (child as React.ReactElement).type === components.Input,
    );

    return (
      <components.ValueContainer {...props} className={styles.valueContainer}>
        <span className={styles.selectedCount} aria-live="polite">
          Выбрано: {count}
        </span>
        {inputChild}
      </components.ValueContainer>
    );
  }

  // Для одиночного выбора или когда ничего не выбрано
  return (
    <components.ValueContainer {...props} className={styles.valueContainer}>
      {children}
    </components.ValueContainer>
  );
};

// Основной компонент
export const MultiSelect = ({
  isMulti = false,
  options,
  ...props
}: MultiSelectProps) => {
  // Для одиночного выбора не передаём кастомные компоненты
  const componentsMap = {
    DropdownIndicator,
    ClearIndicator: () => null,
    IndicatorSeparator: () => null,
    ...(isMulti && { ValueContainer, Option: MultiOption }),
  };

  return (
    <div className={styles.wrapper}>
      <Select<OptionType, boolean>
        {...props}
        isMulti={isMulti}
        options={options}
        hideSelectedOptions={false}
        closeMenuOnSelect={!isMulti}
        components={componentsMap}
        classNames={{
          control: () => styles.control,
          // выпадающее меню
          menu: () => styles.menu,
          // опция в меню
          option: () => styles.option,
          // контейнер выбранных значений
          valueContainer: () => styles.valueContainer,

          placeholder: () => styles.placeholder,

          input: () => styles.input,
        }}
        // Обнуление инлайновых стилей библиотеки react-select
        styles={{
          menuList: () => ({ padding: "8px 0" }),
          valueContainer: () => ({}),
          option: () => ({}),
          menu: () => ({}),
          input: () => ({}),
          dropdownIndicator: (base) => ({
            ...base,
            padding: "0",
            display: "flex",
            alignItems: "center",
          }),
        }}
      />
    </div>
  );
};
