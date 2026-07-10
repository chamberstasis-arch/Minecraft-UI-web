import type { CSSProperties } from "react";
import { normalizeSpriteKey } from "./SpriteMap";
import styles from "./SpriteIcon.module.css";

export type SpriteIconSize = 32 | 64 | 128 | 256 | 512 | "slot";

interface SpriteIconProps {
  iconKey: string;
  size?: SpriteIconSize;
  enchanted?: boolean;
  title?: string;
  className?: string;
}

function scaleFor(size: SpriteIconSize) {
  if (size === "slot") {
    return "var(--mc-sprite-slot-n)";
  }

  return String(32 / size);
}

export function SpriteIcon({
  iconKey,
  size = "slot",
  enchanted = false,
  title,
  className,
}: SpriteIconProps) {
  const sizeClass = size === "slot" || size === 32 ? undefined : `icon-size-${size}`;

  return (
    <span
      aria-hidden={title ? undefined : true}
      className={[
        styles.icon,
        "mc-icon",
        "icon-32",
        sizeClass,
        normalizeSpriteKey(iconKey),
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      data-enchanted={enchanted ? "true" : undefined}
      role={title ? "img" : undefined}
      style={{ "--n": scaleFor(size) } as CSSProperties}
      title={title}
    />
  );
}
