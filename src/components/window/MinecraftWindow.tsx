import type { CSSProperties, PropsWithChildren } from "react";
import type { MinecraftWindowDefinition } from "../../core/types";
import styles from "./MinecraftWindow.module.css";

interface MinecraftWindowProps extends PropsWithChildren {
  definition: MinecraftWindowDefinition;
  className?: string;
}

export function MinecraftWindow({
  definition,
  className,
  children,
}: MinecraftWindowProps) {
  const style = {
    "--window-width": definition.width,
    "--window-height": definition.height,
  } as CSSProperties;

  return (
    <section
      aria-label={definition.title}
      className={[styles.window, className].filter(Boolean).join(" ")}
      style={style}
    >
      {definition.decorations?.map((decoration) => (
        <span
          aria-hidden="true"
          className={styles.decoration}
          data-kind={decoration.kind}
          key={decoration.id}
          style={
            {
              "--x": decoration.x,
              "--y": decoration.y,
              "--width": decoration.width,
              "--height": decoration.height,
            } as CSSProperties
          }
        />
      ))}

      {definition.labels?.map((label) => (
        <span
          className={styles.label}
          key={label.id}
          style={{ "--x": label.x, "--y": label.y } as CSSProperties}
        >
          {label.text}
        </span>
      ))}

      {children}
    </section>
  );
}
