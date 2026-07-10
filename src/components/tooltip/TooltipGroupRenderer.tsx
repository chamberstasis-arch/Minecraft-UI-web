import type { TooltipGroup } from "../../core/tooltipTypes";
import { TooltipContentRenderer } from "./TooltipContentRenderer";
import styles from "./TooltipGroupRenderer.module.css";

interface TooltipGroupRendererProps {
  group: TooltipGroup;
}

export function TooltipGroupRenderer({ group }: TooltipGroupRendererProps) {
  return (
    <section
      className={styles.group}
      data-kind={group.kind}
      data-spacing-before={group.spacingBefore ?? "none"}
    >
      <TooltipContentRenderer content={group.lines} />
    </section>
  );
}
