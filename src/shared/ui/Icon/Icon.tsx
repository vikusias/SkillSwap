/* eslint-disable no-console */
import React, { forwardRef, memo } from "react";

import styles from "./icon.module.css";
import { iconMap } from "./iconMap";
import { IconProps, ICON_SIZES } from "./types";

export const Icon = memo(
  forwardRef<SVGSVGElement, IconProps>(
    (
      {
        name,
        size,
        color = "currentColor",
        ariaLabel,
        className = "",
        ...props
      },
      ref,
    ) => {
      const IconComponent = iconMap[name];
      if (!IconComponent) {
        if (import.meta.env.NODE_ENV === "development") {
          console.warn(`Icon "${name}" not found in iconMap`);
        }
        return null;
      }

      const pixelSize = typeof size === "number" ? size : ICON_SIZES[size];

      const style: React.CSSProperties = {
        width: pixelSize,
        height: pixelSize,
        color,
        fill: color,
      };

      const accessibilityProps = ariaLabel
        ? {
            role: "img",
            "aria-label": ariaLabel,
          }
        : {
            "aria-hidden": true,
          };
      return (
        <IconComponent
          ref={ref}
          style={style}
          className={`${styles.icon} ${className}`}
          {...accessibilityProps}
          {...props}
        />
      );
    },
  ),
);
