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

        menuPortalTarget={document.body} // 👈 ВАЖНО
        menuPosition="absolute"   

        components={componentsMap}
        classNames={{
          control: () => styles.control,
          // выпадающее меню
          menu: () => styles.menu,
          // опция в меню
          option: () => styles.option,
          // контейнер выбранных значений
          valueContainer: () => styles.valueContainer,
          singleValue: () => styles.singleValue,
          placeholder: () => styles.placeholder,
          indicatorsContainer: () => styles.indicatorsContainer,
          dropdownIndicator: () => styles.dropdownIndicator,
          input: () => styles.input,
        }}
        // Обнуление инлайновых стилей библиотеки react-select
        styles={{
        control: (base, state) => ({
          ...base,
          flexWrap: "nowrap",
          boxShadow: "none",

          border: "1px solid #69735d",

          borderRadius: state.menuIsOpen
            ? "12px 12px 0 0"
            : "12px",

          borderBottom: state.menuIsOpen
            ? "1px solid transparent" // 👈 убираем двойную линию
            : base.border,
        }),
          menuList: () => ({ padding: "8px 0" }),
          menuPortal: (base) => ({
            ...base,
            zIndex: 9999,
          }),
          valueContainer: (base) => ({
            ...base,
            minWidth: 0,
            padding: "12px 0",
          }),
          singleValue: (base) => ({
            ...base,
            margin: 0,
          }),
          placeholder: (base) => ({
            ...base,
            margin: 0,
          }),
          option: () => ({}),
          menu: (base) => ({
            ...base,
            marginTop: -12, // убираем зазор
            borderRadius: "0 0 14px 14px",
            border: "1px solid #69735d",
            borderTop: "none",
            boxShadow: "none",
          }),
          input: (base) => ({
            ...base,
            margin: 0,
            padding: 0,
          }),
          indicatorsContainer: (base) => ({
            ...base,
            flexShrink: 0,
          }),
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
