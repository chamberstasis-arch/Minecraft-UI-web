import type { TooltipLine as TooltipLineDefinition } from "../../core/tooltipTypes";
import styles from "./TooltipLine.module.css";

interface TooltipLineProps {
  line: TooltipLineDefinition;
}

export function TooltipLine({ line }: TooltipLineProps) {
  const fallbackTone = line.tone ?? "secondary";

  return (
    <p
      className={styles.line}
      data-indent={line.indent ?? "none"}
      data-rarity={line.rarity}
      data-tone={fallbackTone}
    >
      {line.segments.map((segment, index) => (
        <span
          className={styles.segment}
          data-emphasis={segment.emphasis ?? "normal"}
          data-tone={segment.tone ?? fallbackTone}
          key={`${segment.text}-${index}`}
        >
          {segment.text}
        </span>
      ))}
    </p>
  );
}
