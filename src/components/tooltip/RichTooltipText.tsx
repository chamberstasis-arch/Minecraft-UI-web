import type { Rarity, TooltipTone } from "../../core/tooltipTypes";
import styles from "./RichTooltipText.module.css";

interface RichTooltipTextBaseProps {
  value: string;
  preserveWhitespace?: boolean;
}

export type RichTooltipTextProps =
  | (RichTooltipTextBaseProps & { tone?: Exclude<TooltipTone, "rarity">; rarity?: never })
  | (RichTooltipTextBaseProps & { tone: "rarity"; rarity: Rarity });

export function RichTooltipText({
  value,
  tone = "secondary",
  rarity,
  preserveWhitespace = true,
}: RichTooltipTextProps) {
  return (
    <div
      className={styles.text}
      data-preserve-whitespace={preserveWhitespace ? "true" : "false"}
      data-rarity={rarity}
      data-tone={tone}
    >
      {value}
    </div>
  );
}
