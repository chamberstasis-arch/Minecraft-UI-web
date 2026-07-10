export type Rarity =
  | "common"
  | "uncommon"
  | "rare"
  | "epic"
  | "legendary"
  | "mythic"
  | "special";

export type TooltipTone =
  | "primary"
  | "secondary"
  | "muted"
  | "positive"
  | "danger"
  | "resource"
  | "ability"
  | "highlight"
  | "rarity";

export interface TextSegment {
  text: string;
  tone?: TooltipTone;
  emphasis?: "normal" | "strong";
}

export interface TooltipLine {
  id?: string;
  type: "line";
  segments: TextSegment[];
  tone?: TooltipTone;
  rarity?: Rarity;
  indent?: "none" | "level-1";
}

export interface TooltipSpacer {
  id?: string;
  type: "spacer";
  size?: "line" | "group" | "section";
}

export type TooltipGroupKind =
  | "header"
  | "stats"
  | "description"
  | "ability"
  | "notice"
  | "classification";

export interface TooltipGroup {
  id: string;
  kind: TooltipGroupKind;
  spacingBefore?: "none" | "group" | "section";
  lines: TooltipLine[];
}

export type TooltipContentNode = TooltipLine | TooltipSpacer;

export type TooltipOverflowStrategy = "vanilla" | "viewport-safe";
