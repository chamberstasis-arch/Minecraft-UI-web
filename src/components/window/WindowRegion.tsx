import type { CSSProperties, PropsWithChildren } from "react";
import type { ContentRegionDefinition } from "../../core/types";
import styles from "./WindowRegion.module.css";

interface WindowRegionProps extends PropsWithChildren {
  region: ContentRegionDefinition;
  className?: string;
}

export function WindowRegion({ region, className, children }: WindowRegionProps) {
  return (
    <div
      className={[styles.region, className].filter(Boolean).join(" ")}
      style={
        {
          "--region-x": region.x,
          "--region-y": region.y,
          "--region-width": region.width,
          "--region-height": region.height,
        } as CSSProperties
      }
    >
      {children}
    </div>
  );
}
