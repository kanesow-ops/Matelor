import type { ButtonHTMLAttributes, ReactNode } from "react";
import styles from "../../app/page.module.css";

type IconButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  label: string;
  children: ReactNode;
};

export function IconButton({ label, children, ...props }: IconButtonProps) {
  return (
    <button className={styles.iconButton} aria-label={label} {...props}>
      {children}
    </button>
  );
}
