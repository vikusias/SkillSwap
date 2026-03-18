import styles from "./SkillTag.module.css";
import { SkillTagProps } from "./types";

export const SkillTag = ({ label, color, className = "" }: SkillTagProps) => (
  <span className={`${styles.SkillTag} ${styles[color]} ${className}`}>
    {label}
  </span>
);
