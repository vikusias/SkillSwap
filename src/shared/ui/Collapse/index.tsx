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

  if (disappearingVariant)
    return (
      <div>
        <div
          className={clsx(styles.content, styles.disappearingVariantContent, {
            [styles.contentOpened]: isCollapseOpen,
          })}
        >
          <div
            className={clsx(
              styles.innerContent,
              styles.innerContentDisappearingVariant,
            )}
          >
            {children}
          </div>
        </div>
        <div className={styles.titleContainer} onClick={toggleCollapse}>
          <span
            className={clsx(
              styles.titleText,
              styles.disappearingVariantTextColor,
            )}
          >
            {title}
          </span>
          {arrow && (
            <Icon
              name={isCollapseOpen ? "ChevronUp" : "ChevronDown"}
              size="m"
            />
          )}
        </div>
      </div>
    );

  return (
    <div>
      <div className={styles.titleContainer} onClick={toggleCollapse}>
        <Checkbox
          checkboxType="remove"
          label={title}
          isChecked={isCollapseOpen}
          onChange={(isCollapseOpen) => setIsCollapseOpen(!isCollapseOpen)}
        />
        {arrow && (
          <Icon name={isCollapseOpen ? "ChevronUp" : "ChevronDown"} size="m" />
        )}
      </div>
      <div
        className={clsx(styles.content, {
          [styles.contentOpened]: isCollapseOpen,
        })}
      >
        <div className={styles.innerContent}>{children}</div>
      </div>
    </div>
  );
};
