import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { minecraftGui } from "../core/tokens";
import styles from "./TooltipPortal.module.css";

interface TooltipPortalProps {
  open: boolean;
  anchorRect: DOMRect | null;
  children: ReactNode;
}

interface TooltipPosition {
  x: number;
  y: number;
  ready: boolean;
}

interface ViewportSize {
  width: number;
  height: number;
}

const initialPosition: TooltipPosition = { x: 0, y: 0, ready: false };

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);

export function getTooltipPosition(
  anchorRect: DOMRect,
  tooltipRect: Pick<DOMRect, "width" | "height">,
  viewport: ViewportSize,
  margin: number,
  gap: number,
): TooltipPosition {
  const maxX = Math.max(margin, viewport.width - tooltipRect.width - margin);
  const maxY = Math.max(margin, viewport.height - tooltipRect.height - margin);
  const preferredX = anchorRect.right + gap;
  const x = preferredX <= maxX ? preferredX : anchorRect.left - tooltipRect.width - gap;
  const y = anchorRect.top - margin;

  return {
    x: clamp(x, margin, maxX),
    y: clamp(y, margin, maxY),
    ready: true,
  };
}

export function TooltipPortal({ open, anchorRect, children }: TooltipPortalProps) {
  const portalRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState<TooltipPosition>(initialPosition);

  useLayoutEffect(() => {
    if (!open || !anchorRect || !portalRef.current) {
      setPosition((current) => (current.ready ? initialPosition : current));
      return;
    }

    const updatePosition = () => {
      const portal = portalRef.current;

      if (!portal) {
        return;
      }

      const next = getTooltipPosition(
        anchorRect,
        portal.getBoundingClientRect(),
        { width: window.innerWidth, height: window.innerHeight },
        minecraftGui.tooltip.viewportMargin,
        minecraftGui.tooltip.anchorGap,
      );

      setPosition((current) =>
        current.x === next.x && current.y === next.y && current.ready === next.ready ? current : next,
      );
    };

    updatePosition();

    const resizeObserver =
      "ResizeObserver" in window ? new ResizeObserver(updatePosition) : undefined;
    resizeObserver?.observe(portalRef.current);
    window.addEventListener("resize", updatePosition);

    return () => {
      resizeObserver?.disconnect();
      window.removeEventListener("resize", updatePosition);
    };
  }, [anchorRect, open]);

  if (!open || !anchorRect) {
    return null;
  }

  return createPortal(
    <div
      className={styles.portal}
      ref={portalRef}
      style={{
        left: position.x,
        top: position.y,
        visibility: position.ready ? "visible" : "hidden",
      }}
    >
      {children}
    </div>,
    document.body,
  );
}
