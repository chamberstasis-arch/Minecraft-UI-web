import type { TooltipContentNode } from "../../core/tooltipTypes";
import { TooltipLine } from "./TooltipLine";
import { TooltipSpacer } from "./TooltipSpacer";

interface TooltipContentRendererProps {
  content: readonly TooltipContentNode[];
}

export function TooltipContentRenderer({ content }: TooltipContentRendererProps) {
  return content.map((node, index) => {
    const key = node.id ?? `${node.type}-${index}`;

    return node.type === "line" ? (
      <TooltipLine key={key} line={node} />
    ) : (
      <TooltipSpacer key={key} spacer={node} />
    );
  });
}
