import type { ComponentProps } from "react";
import { InventoryGrid } from "./InventoryGrid";

export function Hotbar(props: ComponentProps<typeof InventoryGrid>) {
  return <InventoryGrid {...props} />;
}
