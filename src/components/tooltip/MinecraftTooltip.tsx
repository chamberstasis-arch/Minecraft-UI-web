import type { CSSProperties } from "react";
import type { TooltipContentNode, TooltipGroup, TooltipOverflowStrategy } from "../../core/tooltipTypes";
import { TooltipContentRenderer } from "./TooltipContentRenderer";
import { TooltipGroupRenderer } from "./TooltipGroupRenderer";
import { RichTooltipText, type RichTooltipTextProps } from "./RichTooltipText";
import styles from "./MinecraftTooltip.module.css";

interface MinecraftTooltipSharedProps {
  id?: string;
  overflowStrategy?: TooltipOverflowStrategy;
  viewportSafeInlineSize?: string;
  embedded?: boolean;
}

type MinecraftTooltipProps = MinecraftTooltipSharedProps &
  (
    | { content: readonly TooltipContentNode[]; groups?: never; richText?: never }
    | { groups: readonly TooltipGroup[]; content?: never; richText?: never }
    | { content?: never; groups?: never; richText: RichTooltipTextProps }
  );

export function MinecraftTooltip({
  content,
  groups,
  richText,
  id,
  overflowStrategy = "vanilla",
  viewportSafeInlineSize,
  embedded = false,
}: MinecraftTooltipProps) {
  const style =
    overflowStrategy === "viewport-safe"
      ? ({
          "--tooltip-viewport-inline-size":
            viewportSafeInlineSize ?? "calc(100vw - var(--tooltip-viewport-safe-gap))",
        } as CSSProperties)
      : undefined;

  return (
    <div
      className={styles.tooltip}
      data-embedded={embedded ? "true" : undefined}
      data-overflow-strategy={overflowStrategy}
      id={id}
      role={embedded ? undefined : "tooltip"}
      style={style}
    >
      <div className={styles.content} data-tooltip-content>
        {richText ? <RichTooltipText {...richText} /> : null}
        {groups?.map((group) => <TooltipGroupRenderer group={group} key={group.id} />)}
        {content ? <TooltipContentRenderer content={content} /> : null}
      </div>
    </div>
  );
}
