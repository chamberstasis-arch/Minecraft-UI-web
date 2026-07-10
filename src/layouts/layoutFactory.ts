import type {
  GridLayoutDefinition,
  Point,
  SingleSlotLayoutDefinition,
  SlotDefinition,
  SlotType,
} from "../core/types";

interface GridInput {
  id: string;
  slotPrefix: string;
  type: SlotType;
  origin: Point;
  rows: number;
  columns: number;
  labels?: readonly string[];
  slotIds?: readonly string[];
}

export function createGridLayout({
  id,
  slotPrefix,
  type,
  origin,
  rows,
  columns,
  labels = [],
  slotIds = [],
}: GridInput): GridLayoutDefinition {
  const slots = Array.from({ length: rows * columns }, (_, index): SlotDefinition => ({
    id: slotIds[index] ?? `${slotPrefix}-${index}`,
    row: Math.floor(index / columns),
    col: index % columns,
    type,
    label: labels[index],
  }));

  return { id, origin, rows, columns, slots };
}

export function createSingleSlotLayout(
  id: string,
  slotId: string,
  type: SlotType,
  origin: Point,
  label?: string,
): SingleSlotLayoutDefinition {
  return {
    id,
    origin,
    slot: {
      id: slotId,
      row: 0,
      col: 0,
      type,
      label,
    },
  };
}
