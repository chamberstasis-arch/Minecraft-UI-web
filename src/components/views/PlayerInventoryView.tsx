import { items } from "../../data/items";
import { playerInventoryState } from "../../data/inventories";
import { armorLayout, offhandLayout } from "../../layouts/armorLayout";
import {
  playerCraftingLayout,
  playerCraftingResultLayout,
  playerHotbarLayout,
  playerInventoryWindow,
  playerMainInventoryLayout,
} from "../../layouts/playerInventory";
import { ArmorSlots } from "../inventory/ArmorSlots";
import { CraftingGrid } from "../inventory/CraftingGrid";
import { Hotbar } from "../inventory/Hotbar";
import { InventoryGrid } from "../inventory/InventoryGrid";
import { ResultSlot } from "../inventory/ResultSlot";
import { MinecraftWindow } from "../window/MinecraftWindow";
import styles from "./ViewShell.module.css";

export function PlayerInventoryView() {
  return (
    <article className={styles.view}>
      <h2 className={styles.title}>Player Inventory</h2>
      <MinecraftWindow definition={playerInventoryWindow}>
        <ArmorSlots
          armorLayout={armorLayout}
          items={items}
          offhandLayout={offhandLayout}
          state={playerInventoryState}
        />
        <CraftingGrid items={items} layout={playerCraftingLayout} state={playerInventoryState} />
        <ResultSlot items={items} layout={playerCraftingResultLayout} state={playerInventoryState} />
        <InventoryGrid items={items} layout={playerMainInventoryLayout} state={playerInventoryState} />
        <Hotbar items={items} layout={playerHotbarLayout} state={playerInventoryState} />
      </MinecraftWindow>
    </article>
  );
}
