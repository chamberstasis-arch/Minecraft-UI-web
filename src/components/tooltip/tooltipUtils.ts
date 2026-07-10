import type { TooltipGroup } from "../../core/tooltipTypes";

export function getTooltipTitle(groups: readonly TooltipGroup[]) {
  const firstGroup = groups[0];
  if (!firstGroup) {
    return "Item";
  }

  const firstLine = firstGroup.lines[0];
  return firstLine ? firstLine.segments.map((segment) => segment.text).join("") : "Item";
}
