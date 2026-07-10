import type { TooltipGroup } from "./tooltipTypes";

export type {
  Rarity,
  TextSegment,
  TooltipContentNode,
  TooltipGroup,
  TooltipGroupKind,
  TooltipLine,
  TooltipOverflowStrategy,
  TooltipSpacer,
  TooltipTone,
} from "./tooltipTypes";

export interface ItemDefinition {
  id: string;
  iconKey: string;
  tooltip: TooltipGroup[];
}

export interface ItemStack {
  itemId: string;
  quantity?: number;
  enchanted?: boolean;
}

export type SlotType =
  | "inventory"
  | "hotbar"
  | "crafting"
  | "result"
  | "armor"
  | "offhand"
  | "menu";

export interface SlotDefinition {
  id: string;
  row: number;
  col: number;
  type: SlotType;
  label?: string;
}

export interface Point {
  x: number;
  y: number;
}

export interface GridLayoutDefinition {
  id: string;
  origin: Point;
  rows: number;
  columns: number;
  slots: SlotDefinition[];
}

export interface SingleSlotLayoutDefinition {
  id: string;
  origin: Point;
  slot: SlotDefinition;
}

export interface InventoryState {
  id: string;
  slots: Record<string, ItemStack | undefined>;
}

export interface WindowLabelDefinition extends Point {
  id: string;
  text: string;
}

export type DecorationKind = "playerPreview" | "craftingArrow" | "panel" | "divider";

export interface WindowDecorationDefinition extends Point {
  id: string;
  kind: DecorationKind;
  width: number;
  height: number;
}

export interface MinecraftWindowDefinition {
  id: string;
  title: string;
  width: number;
  height: number;
  labels?: WindowLabelDefinition[];
  decorations?: WindowDecorationDefinition[];
}

export interface ContentRegionDefinition extends Point {
  id: string;
  width: number;
  height: number;
}

export type ItemCatalog = Record<string, ItemDefinition>;
