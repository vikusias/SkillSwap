import { Logo } from "@shared/ui/Logo/Logo";
import { Typography } from "@shared/ui/Typography/Typography";
import clsx from "clsx";
import { ReactNode } from "react";

import styles from "./AuthShell.module.css";

type AuthShellProps = {
  header: ReactNode;
  children: ReactNode;
  asideIllustration: ReactNode;
  asideTitle: string;
  asideDescription: string;
  className?: string;
};

export const AuthShell = ({
  header,
  children,
  asideIllustration,
  asideTitle,
  asideDescription,
  className,
}: AuthShellProps) => (
  <main className={clsx(styles.root, className)}>
    <div className={styles.topBar}>
      <div className={styles.brand}>
        <Logo withText />
      </div>

      <div className={styles.header}>{header}</div>
    </div>

    <div className={styles.content}>
      <section className={clsx(styles.panel, styles.formPanel)}>
        {children}
      </section>

      <aside className={clsx(styles.panel, styles.asidePanel)}>
        <div className={styles.illustration}>{asideIllustration}</div>

        <div className={styles.asideCopy}>
          <Typography variant="h2" className={styles.asideTitle}>
            {asideTitle}
          </Typography>

          <Typography
            variant="body1"
            color="secondary"
            className={styles.asideDescription}
          >
            {asideDescription}
          </Typography>
        </div>
      </aside>
    </div>
  </main>
);
