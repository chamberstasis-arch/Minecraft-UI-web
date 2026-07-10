import type { CSSProperties } from "react";
import type {
  InventoryState,
  ItemCatalog,
  SingleSlotLayoutDefinition,
  SlotDefinition,
} from "../../core/types";
import { InventorySlot } from "./InventorySlot";
import styles from "./SingleSlot.module.css";

interface SingleSlotProps {
  layout: SingleSlotLayoutDefinition;
  state: InventoryState;
  items: ItemCatalog;
  onSlotClick?: (slot: SlotDefinition) => void;
}

export function SingleSlot({ layout, state, items, onSlotClick }: SingleSlotProps) {
  const stack = state.slots[layout.slot.id];
  const item = stack ? items[stack.itemId] : undefined;

  return (
    <div
      className={styles.position}
      style={{ "--slot-x": layout.origin.x, "--slot-y": layout.origin.y } as CSSProperties}
    >
      <InventorySlot
        definition={layout.slot}
        item={item}
        onActivate={onSlotClick}
        stack={stack}
      />
    </div>
  );
}
