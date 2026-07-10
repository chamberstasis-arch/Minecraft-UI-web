import type { TooltipSpacer as TooltipSpacerDefinition } from "../../core/tooltipTypes";
import styles from "./TooltipSpacer.module.css";

interface TooltipSpacerProps {
  spacer: TooltipSpacerDefinition;
}

export function TooltipSpacer({ spacer }: TooltipSpacerProps) {
  return <div aria-hidden="true" className={styles.spacer} data-size={spacer.size ?? "line"} />;
}
