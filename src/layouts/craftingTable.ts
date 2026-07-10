import { GUI_HEIGHT, GUI_WIDTH, minecraftGui } from "../core/tokens";
import type { MinecraftWindowDefinition } from "../core/types";
import { createGridLayout, createSingleSlotLayout } from "./layoutFactory";

export const craftingTableWindow: MinecraftWindowDefinition = {
  id: "crafting-table",
  title: "Crafting Table",
  width: GUI_WIDTH,
  height: GUI_HEIGHT,
  labels: [
    { id: "crafting-label", text: "Crafting", x: 28, y: 6 },
    { id: "inventory-label", text: "Inventory", x: 8, y: 72 },
  ],
  decorations: [
    { id: "crafting-arrow", kind: "craftingArrow", x: 86, y: 37, width: 24, height: 17 },
  ],
};

export const tableCraftingLayout = createGridLayout({
  id: "table-crafting-grid",
  slotPrefix: "table-craft",
  type: "crafting",
  origin: { x: 30, y: 17 },
  rows: minecraftGui.grid.tableCrafting,
  columns: minecraftGui.grid.tableCrafting,
});

export const tableResultLayout = createSingleSlotLayout(
  "table-result",
  "table-result",
  "result",
  { x: 124, y: 35 },
);

export const tableInventoryLayout = createGridLayout({
  id: "table-inventory",
  slotPrefix: "table-inventory",
  type: "inventory",
  origin: { x: 8, y: 84 },
  rows: minecraftGui.grid.inventoryRows,
  columns: minecraftGui.grid.inventoryColumns,
});

export const tableHotbarLayout = createGridLayout({
  id: "table-hotbar",
  slotPrefix: "table-hotbar",
  type: "hotbar",
  origin: { x: 8, y: 142 },
  rows: 1,
  columns: minecraftGui.grid.hotbarColumns,
});
