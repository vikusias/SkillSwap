import { skillCategories } from "@shared/mocks/skillCategories";
import { Icon } from "@shared/ui";
import clsx from "clsx";

import styles from "./SkillsMegaMenu.module.css";

export const SkillsMegaMenu = () => (
  <div className={styles.root}>
    <div className={styles.grid}>
      {skillCategories.map((category) => (
        <section key={category.id} className={styles.category}>
          <span
            className={clsx(styles.iconBadge, styles[category.id])}
            aria-hidden="true"
          >
            <Icon
              name={category.icon}
              size={20}
              color="var(--color-neutral-text-primary)"
            />
          </span>

          <div className={styles.categoryContent}>
            <h2 className={styles.title}>{category.title}</h2>

            <div className={styles.subcategoryList}>
              {category.subcategories.map((subcategory) => (
                <button
                  key={subcategory.id}
                  type="button"
                  className={styles.subcategoryButton}
                >
                  {subcategory.title}
                </button>
              ))}
            </div>
          </div>
        </section>
      ))}
    </div>
  </div>
);
