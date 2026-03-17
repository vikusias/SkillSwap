import clsx from "clsx";
import { FC, useState } from "react";

import { Checkbox } from "../Checkbox/Checkbox";
import { Icon } from "../icon/Icon";

import styles from "./Collapse.module.css";
import { TCollapseProps } from "./type";

export const Collapse: FC<TCollapseProps> = ({
  title,
  children,
  variant = "basic",
  arrow = false,
  isOpen = false,
}) => {
  const [isCollapseOpen, setIsCollapseOpen] = useState(isOpen);

  const toggleCollapse = () => setIsCollapseOpen(!isCollapseOpen);

  const disappearingVariant = variant === "disappearing";
  const basicVariant = !disappearingVariant;
  const isCollapseUnwraped =
    basicVariant || (disappearingVariant && !isCollapseOpen);

  return (
    <div>
      {isCollapseUnwraped && (
        <div className={styles.titleContainer} onClick={toggleCollapse}>
          {!disappearingVariant && (
            <Checkbox
              checkboxType="remove"
              label={title}
              isChecked={isCollapseOpen}
              onChange={(isCollapseOpen) => setIsCollapseOpen(!isCollapseOpen)}
            />
          )}
          {disappearingVariant && (
            <span
              className={clsx(styles.titleText, {
                [styles.disappearingVariantTextColor]: disappearingVariant,
              })}
            >
              {title}
            </span>
          )}
          {arrow && (
            <Icon
              name={isCollapseOpen ? "ChevronUp" : "ChevronDown"}
              size="m"
            />
          )}
        </div>
      )}
      <div
        className={clsx(styles.content, {
          [styles.contentOpened]: isCollapseOpen,
          [styles.disappearingVariantContent]: disappearingVariant,
        })}
      >
        <div
          className={clsx(styles.innerContent, {
            [styles.innerContentDisappearingVariant]: disappearingVariant,
          })}
        >
          {children}
        </div>
      </div>
    </div>
  );
};
