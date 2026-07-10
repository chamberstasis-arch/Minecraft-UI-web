import type { ComponentProps } from "react";
import { InventoryGrid } from "./InventoryGrid";

export function CraftingGrid(props: ComponentProps<typeof InventoryGrid>) {
  return <InventoryGrid {...props} />;
}
