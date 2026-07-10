import { craftingTableState } from "../../data/inventories";
import { items } from "../../data/items";
import {
  craftingTableWindow,
  tableCraftingLayout,
  tableHotbarLayout,
  tableInventoryLayout,
  tableResultLayout,
} from "../../layouts/craftingTable";
import { CraftingGrid } from "../inventory/CraftingGrid";
import { Hotbar } from "../inventory/Hotbar";
import { InventoryGrid } from "../inventory/InventoryGrid";
import { ResultSlot } from "../inventory/ResultSlot";
import { MinecraftWindow } from "../window/MinecraftWindow";
import styles from "./ViewShell.module.css";

export function CraftingTableView() {
  return (
    <article className={styles.view}>
      <h2 className={styles.title}>Crafting Table</h2>
      <MinecraftWindow definition={craftingTableWindow}>
        <CraftingGrid items={items} layout={tableCraftingLayout} state={craftingTableState} />
        <ResultSlot items={items} layout={tableResultLayout} state={craftingTableState} />
        <InventoryGrid items={items} layout={tableInventoryLayout} state={craftingTableState} />
        <Hotbar items={items} layout={tableHotbarLayout} state={craftingTableState} />
      </MinecraftWindow>
    </article>
  );
}
