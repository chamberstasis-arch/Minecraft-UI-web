import type { TooltipGroup, TooltipOverflowStrategy } from "../../core/tooltipTypes";
import { TooltipPortal } from "../../tooltip/TooltipPortal";
import { MinecraftTooltip } from "../tooltip/MinecraftTooltip";

interface TooltipContainerProps {
  anchorRect: DOMRect | null;
  open: boolean;
  groups: readonly TooltipGroup[];
  id?: string;
  overflowStrategy?: TooltipOverflowStrategy;
  viewportSafeInlineSize?: string;
}

export function TooltipContainer({
  anchorRect,
  open,
  groups,
  id,
  overflowStrategy = "vanilla",
  viewportSafeInlineSize,
}: TooltipContainerProps) {
  return (
    <TooltipPortal anchorRect={anchorRect} open={open}>
      <MinecraftTooltip
        groups={groups}
        id={id}
        overflowStrategy={overflowStrategy}
        viewportSafeInlineSize={viewportSafeInlineSize}
      />
    </TooltipPortal>
  );
}
