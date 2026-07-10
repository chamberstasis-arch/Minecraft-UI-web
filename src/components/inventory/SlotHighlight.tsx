import type { HTMLAttributes } from "react";
import styles from "./SlotHighlight.module.css";

export function SlotHighlight({ className, ...props }: HTMLAttributes<HTMLSpanElement>) {
  return <span {...props} aria-hidden="true" className={[styles.highlight, className].filter(Boolean).join(" ")} />;
}
