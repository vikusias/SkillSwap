import { Logo, Typography } from "@shared/ui";
import React from "react";

import styles from "./Footer.module.css";

const FOOTER_LINKS = [
  { label: "О проекте", href: "#" },
  { label: "Контакты", href: "#" },
  { label: "Политика конфиденциальности", href: "#" },
  { label: "Все навыки", href: "#" },
  { label: "Блог", href: "#" },
  { label: "Пользовательское соглашение", href: "#" },
];

export const Footer: React.FC = () => (
  <footer className={styles.footer}>
    <div className={styles.content}>
      {/* Логотип */}
      <div className={styles.logoSection}>
        <Logo withText />
      </div>

      {/* Навигация */}
      <nav className={styles.nav}>
        <ul className={styles.linksList}>
          {FOOTER_LINKS.map((link) => (
            <li key={link.label}>
              <a href={link.href} className={styles.link}>
                <Typography variant="body1" color="primary">
                  {link.label}
                </Typography>
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </div>

    {/* Копирайт */}
    <div className={styles.bottom}>
      <Typography variant="caption" color="secondary">
        SkillSwap - 2025
      </Typography>
    </div>
  </footer>
);
