
import styles from "./SkillTag.module.css";

type SkillTagProps = {

label: string // текст внутри тега
color: 'yellow' | 'blue' | 'green' | 'purple' | 'pink' | 'orange' | 'gray'
className?: string

}

export const SkillTag = ({
  label,
  color,
  className = "",
}: SkillTagProps) => {
  return (
    <span className={`${styles.SkillTag} ${styles[color]} ${className}`}>
      {label}
    </span>
  );
};