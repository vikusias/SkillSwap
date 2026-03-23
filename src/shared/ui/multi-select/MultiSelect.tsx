import { Icon } from "@shared/ui/icon/Icon";
import clsx from "clsx";
import React, { useId } from "react";
import Select, {
  components,
  ValueContainerProps,
  OptionProps,
  DropdownIndicatorProps,
  ClearIndicatorProps,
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

const ClearIndicator = (props: ClearIndicatorProps<OptionType, boolean>) => (
  <components.ClearIndicator {...props}>
    <Icon name="Cross" size="s" />
  </components.ClearIndicator>
);

// Опция с иконкой для множественного выбора
const MultiOption = (props: OptionProps<OptionType, boolean>) => (
  <components.Option {...props} className={styles.option}>
    <Icon
      name={props.isSelected ? "CheckboxDone" : "CheckboxEmpty"}
      size="s"
      color={
        props.isSelected
          ? "var(--color-brand-green-dark)"
          : "var(--color-neutral-text-secondary)"
      }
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
  isClearable = false,
  options,
  error = false,
  helperText,
  ...props
}: MultiSelectProps) => {
  const generatedId = useId();
  const hasError = Boolean(error);
  const errorText = typeof error === "string" ? error : undefined;
  const descriptionText = errorText ?? helperText;
  const descriptionId = descriptionText
    ? `${props.inputId ?? generatedId}-description`
    : undefined;
  const componentsMap = {
    DropdownIndicator,
    ...(isClearable && { ClearIndicator }),
    IndicatorSeparator: () => null,
    ...(isMulti && { ValueContainer, Option: MultiOption }),
  };

  return (
    <div className={styles.wrapper}>
      <Select<OptionType, boolean>
        {...props}
        isMulti={isMulti}
        isClearable={isClearable}
        aria-invalid={hasError || undefined}
        aria-describedby={descriptionId}
        options={options}
        menuPlacement="bottom"
        maxMenuHeight={240}
        hideSelectedOptions={false}
        closeMenuOnSelect={!isMulti}
        noOptionsMessage={() => "Ничего не найдено"}
        components={componentsMap}
        classNames={{
          control: (state) =>
            clsx(
              styles.control,
              hasError && styles.controlError,
              state.isDisabled && styles.controlDisabled,
            ),
          // выпадающее меню
          menu: () => styles.menu,
          // опция в меню
          option: () => styles.option,
          // контейнер выбранных значений
          valueContainer: () => styles.valueContainer,
          singleValue: () => styles.singleValue,
          placeholder: () => styles.placeholder,
          indicatorsContainer: () => styles.indicatorsContainer,
          clearIndicator: () => styles.clearIndicator,
          dropdownIndicator: () => styles.dropdownIndicator,
          input: () => styles.input,
        }}
        styles={{
          control: (base, state) => ({
            ...base,
            flexWrap: "nowrap",
            borderColor: state.isFocused
              ? hasError
                ? "var(--color-status-error)"
                : "var(--color-brand-green-dark)"
              : hasError
                ? "var(--color-status-error)"
                : "var(--color-neutral-text-secondary)",
            boxShadow: state.isFocused
              ? hasError
                ? "0 0 0 3px rgb(191 57 32 / 14%)"
                : "0 0 0 3px rgb(171 210 122 / 28%)"
              : "none",
            "&:hover": {
              borderColor: state.isFocused
                ? hasError
                  ? "var(--color-status-error)"
                  : "var(--color-brand-green-dark)"
                : hasError
                  ? "var(--color-status-error)"
                  : "var(--color-neutral-text-secondary)",
            },
          }),
          menuList: (base) => ({
            ...base,
            padding: "8px 0",
            maxHeight: "240px",
            overflowY: "auto",
          }),
          menu: (base) => ({
            ...base,
            boxShadow: "none",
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

      {descriptionText && (
        <p
          id={descriptionId}
          className={clsx(
            styles.message,
            hasError ? styles.errorText : styles.helperText,
          )}
        >
          {descriptionText}
        </p>
      )}
    </div>
  );
};
