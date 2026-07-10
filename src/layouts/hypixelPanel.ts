import type { ContentRegionDefinition, MinecraftWindowDefinition } from "../core/types";
import { createGridLayout, createSingleSlotLayout } from "./layoutFactory";

export const hypixelPanelWindow: MinecraftWindowDefinition = {
  id: "hypixel-panel",
  title: "SkyBlock Item",
  width: 218,
  height: 166,
  labels: [
    { id: "item-label", text: "Item", x: 10, y: 8 },
    { id: "details-label", text: "Item Details", x: 54, y: 8 },
  ],
  decorations: [
    { id: "item-rail", kind: "panel", x: 8, y: 18, width: 34, height: 136 },
    { id: "details-panel", kind: "panel", x: 48, y: 18, width: 160, height: 136 },
    { id: "divider", kind: "divider", x: 43, y: 18, width: 1, height: 136 },
  ],
};

export const hypixelFeaturedLayout = createSingleSlotLayout(
  "hypixel-featured",
  "hypixel-featured",
  "menu",
  { x: 16, y: 24 },
);

export const hypixelAttributeLayout = createGridLayout({
  id: "hypixel-attributes",
  slotPrefix: "hypixel-attribute",
  type: "menu",
  origin: { x: 16, y: 54 },
  rows: 5,
  columns: 1,
});

export const hypixelDetailsRegion: ContentRegionDefinition = {
  id: "hypixel-details",
  x: 55,
  y: 25,
  width: 142,
  height: 122,
};
