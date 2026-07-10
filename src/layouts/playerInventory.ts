import { GUI_HEIGHT, GUI_WIDTH, minecraftGui } from "../core/tokens";
import type { MinecraftWindowDefinition } from "../core/types";
import { createGridLayout, createSingleSlotLayout } from "./layoutFactory";

export const playerInventoryWindow: MinecraftWindowDefinition = {
  id: "player-inventory",
  title: "Player Inventory",
  width: GUI_WIDTH,
  height: GUI_HEIGHT,
  labels: [
    { id: "crafting-label", text: "Crafting", x: 98, y: 6 },
    { id: "inventory-label", text: "Inventory", x: 8, y: 72 },
  ],
  decorations: [
    { id: "player-preview", kind: "playerPreview", x: 31, y: 8, width: 36, height: 54 },
    { id: "crafting-arrow", kind: "craftingArrow", x: 134, y: 31, width: 14, height: 10 },
  ],
};

export const playerMainInventoryLayout = createGridLayout({
  id: "player-main-grid",
  slotPrefix: "inventory",
  type: "inventory",
  origin: { x: 8, y: 84 },
  rows: minecraftGui.grid.inventoryRows,
  columns: minecraftGui.grid.inventoryColumns,
});

export const playerHotbarLayout = createGridLayout({
  id: "player-hotbar",
  slotPrefix: "hotbar",
  type: "hotbar",
  origin: { x: 8, y: 142 },
  rows: 1,
  columns: minecraftGui.grid.hotbarColumns,
});

export const playerCraftingLayout = createGridLayout({
  id: "player-crafting",
  slotPrefix: "player-craft",
  type: "crafting",
  origin: { x: 98, y: 18 },
  rows: minecraftGui.grid.playerCrafting,
  columns: minecraftGui.grid.playerCrafting,
});

export const playerCraftingResultLayout = createSingleSlotLayout(
  "player-crafting-result",
  "player-craft-result",
  "result",
  { x: 154, y: 28 },
);
