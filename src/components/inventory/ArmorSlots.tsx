import type { InventoryState, ItemCatalog, GridLayoutDefinition, SingleSlotLayoutDefinition } from "../../core/types";
import { InventoryGrid } from "./InventoryGrid";
import { SingleSlot } from "./SingleSlot";

interface ArmorSlotsProps {
  armorLayout: GridLayoutDefinition;
  offhandLayout: SingleSlotLayoutDefinition;
  state: InventoryState;
  items: ItemCatalog;
}

export function ArmorSlots({ armorLayout, offhandLayout, state, items }: ArmorSlotsProps) {
  return (
    <>
      <InventoryGrid items={items} layout={armorLayout} state={state} />
      <SingleSlot items={items} layout={offhandLayout} state={state} />
    </>
  );
}
