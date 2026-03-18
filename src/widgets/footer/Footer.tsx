import React from "react";

import { Logo } from "../../shared/ui/Logo/Logo";
import { Typography } from "../../shared/ui/Typography/Typography";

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
    <div className={styles.container}>
      <div className={styles.content}>
        {/* Логотип */}
        <div className={styles.logoSection}>
          <Logo />
          <Typography variant="h3" color="primary">
            SkillSwap
          </Typography>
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
    </div>
  </footer>
);
