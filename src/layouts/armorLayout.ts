import { minecraftGui } from "../core/tokens";
import { createGridLayout, createSingleSlotLayout } from "./layoutFactory";

export const armorLayout = createGridLayout({
  id: "player-armor",
  slotPrefix: "armor",
  type: "armor",
  origin: { x: 8, y: 8 },
  rows: minecraftGui.grid.armorRows,
  columns: 1,
  labels: ["helmet", "chestplate", "leggings", "boots"],
  slotIds: ["armor-helmet", "armor-chestplate", "armor-leggings", "armor-boots"],
});

export const offhandLayout = createSingleSlotLayout(
  "player-offhand",
  "offhand",
  "offhand",
  { x: 77, y: 62 },
  "offhand",
);
