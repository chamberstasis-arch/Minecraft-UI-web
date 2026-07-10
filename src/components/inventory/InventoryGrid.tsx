import type { CSSProperties } from "react";
import type {
  GridLayoutDefinition,
  InventoryState,
  ItemCatalog,
  SlotDefinition,
} from "../../core/types";
import { InventorySlot } from "./InventorySlot";
import styles from "./InventoryGrid.module.css";

interface InventoryGridProps {
  layout: GridLayoutDefinition;
  state: InventoryState;
  items: ItemCatalog;
  onSlotClick?: (slot: SlotDefinition) => void;
  className?: string;
}

export function InventoryGrid({
  layout,
  state,
  items,
  onSlotClick,
  className,
}: InventoryGridProps) {
  return (
    <div
      aria-label={layout.id}
      className={[styles.grid, className].filter(Boolean).join(" ")}
      role="group"
      style={
        {
          "--grid-x": layout.origin.x,
          "--grid-y": layout.origin.y,
          "--grid-rows": layout.rows,
          "--grid-columns": layout.columns,
        } as CSSProperties
      }
    >
      {layout.slots.map((slot) => {
        const stack = state.slots[slot.id];
        const item = stack ? items[stack.itemId] : undefined;

        return (
          <InventorySlot
            definition={slot}
            item={item}
            key={slot.id}
            onActivate={onSlotClick}
            stack={stack}
          />
        );
      })}
    </div>
  );
}
