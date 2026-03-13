import React from "react";

import { Icon } from "../icon/Icon";

import styles from "./RadioGroupUI.module.css";

interface RadioGroupUIProps {
  name: string;
  options: string[];
  selected: string;
  onChange: (value: string) => void;
  title?: string;
}

export const RadioGroupUI: React.FC<RadioGroupUIProps> = ({
  name,
  options,
  selected,
  onChange,
  title,
}) => (
  <div className={styles.container}>
    {title && <h3 className={styles.title}>{title}</h3>}

    <div className={styles.group}>
      {options.map((option) => {
        const isSelected = selected === option;

        return (
          <label key={option} className={styles.label}>
            <input
              type="radio"
              name={name}
              value={option}
              checked={isSelected}
              onChange={() => onChange(option)}
              className={styles.input}
            />

            <Icon
              name={isSelected ? "RadiobuttonActive" : "RadiobuttonEmpty"}
              size={24}
              className={styles.radioIcon}
              color={
                isSelected
                  ? "var(--color-brand-green-dark)"
                  : "var(--color-neutral-text-secondary)"
              }
            />

            <span className={styles.text}>{option}</span>
          </label>
        );
      })}
    </div>
  </div>
);
