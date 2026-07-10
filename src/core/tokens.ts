import type { CSSProperties } from "react";

export const GUI_WIDTH = 176;
export const GUI_HEIGHT = 166;
export const GUI_SCALE = 3;

export const SLOT_SIZE = 18;
export const SLOT_PADDING = 1;
export const SLOT_CONTENT_SIZE = 16;
export const SLOT_GAP = 0;
export const SLOT_STEP = SLOT_SIZE + SLOT_GAP;

export const FONT_FAMILY_MC = '"Minecraft", "Mojangles", "Minecraftia", monospace';
export const FONT_SIZE_LABEL = 8;
export const FONT_SIZE_TOOLTIP = 8;
export const FONT_SIZE_TITLE = 12;
export const LINE_HEIGHT_TOOLTIP = 8;

export const TOOLTIP_VIEWPORT_SAFE_GAP = 8;
export const TOOLTIP_VIEWPORT_MARGIN = (TOOLTIP_VIEWPORT_SAFE_GAP * GUI_SCALE) / 2;
export const TOOLTIP_ANCHOR_GAP = 4 * GUI_SCALE;
export const TOOLTIP_HOVER_DELAY = 70;
export const TOOLTIP_PADDING_INLINE = 16;
export const TOOLTIP_PADDING_BLOCK = 10;
export const TOOLTIP_LINE_GAP = 0;
export const TOOLTIP_BLOCK_GAP_SM = 8;
export const TOOLTIP_BLOCK_GAP_LG = 16;
export const TOOLTIP_LINE_HEIGHT_UNIT = 9;
export const TOOLTIP_LINE_BOX = FONT_SIZE_TOOLTIP;
export const TOOLTIP_BASELINE_OFFSET = 0;
export const TOOLTIP_BORDER_WIDTH = 1;
export const TOOLTIP_OUTLINE_WIDTH = 1;

export const GLINT_COLOR = "#a45cff";
export const GLINT_SPEED = "2.85s";
export const GLINT_ANGLE = "115deg";

export const minecraftColors = {
  black: "#000000",
  darkBlue: "#0000aa",
  darkGreen: "#00aa00",
  darkAqua: "#00aaaa",
  darkRed: "#aa0000",
  darkPurple: "#aa00aa",
  gold: "#ffaa00",
  gray: "#aaaaaa",
  darkGray: "#555555",
  blue: "#5555ff",
  green: "#55ff55",
  aqua: "#55ffff",
  red: "#ff5555",
  lightPurple: "#ff55ff",
  yellow: "#ffff55",
  white: "#ffffff",
} as const;

export const tooltipColors = {
  surface: "#10000f",
  surfaceOverlay: "#180516",
  border: "#230061",
  outline: "#050006",
  shadow: "rgb(0 0 0 / 0.75)",
} as const;

export const interfaceColors = {
  appSurface: "#101116",
  appGrid: "rgb(255 255 255 / 0.025)",
  windowLabel: "#404040",
  windowDropShadow: "rgb(0 0 0 / 0.44)",
  playerPreview: "#3f3f3f",
  playerPreviewInset: "#1f1f1f",
  playerSkin: "#a87850",
  playerShirt: "#2f65a8",
  playerPants: "#314c9c",
  panelSurface: "#28242e",
  panelHighlight: "#4a4353",
  panelShadow: "#100d13",
  hypixelWindowText: "#d6d6d6",
  slotCorner: "#cfcfcf",
  slotHoverDark: "#4f4f4f",
  slotHoverMid: "#676767",
  slotHoverLight: "#e0e0e0",
  slotHighlight: "rgb(255 255 255 / 0.18)",
  glintDeep: "#5522aa",
  glintLight: "rgb(255 255 255 / 0.42)",
  glintWaveA: "rgb(214 68 255 / 0.48)",
  glintWaveB: "rgb(80 30 184 / 0.62)",
  debugGrid: "rgb(85 255 255 / 0.42)",
} as const;

export const minecraftGui = {
  scale: GUI_SCALE,
  window: {
    width: GUI_WIDTH,
    height: GUI_HEIGHT,
  },
  slot: {
    size: SLOT_SIZE,
    padding: SLOT_PADDING,
    contentSize: SLOT_CONTENT_SIZE,
    gap: SLOT_GAP,
    step: SLOT_STEP,
  },
  grid: {
    inventoryRows: 3,
    inventoryColumns: 9,
    hotbarColumns: 9,
    playerCrafting: 2,
    tableCrafting: 3,
    armorRows: 4,
  },
  font: {
    label: FONT_SIZE_LABEL,
    tooltip: FONT_SIZE_TOOLTIP,
    title: FONT_SIZE_TITLE,
    tooltipLineHeight: LINE_HEIGHT_TOOLTIP,
  },
  tooltip: {
    viewportMargin: TOOLTIP_VIEWPORT_MARGIN,
    anchorGap: TOOLTIP_ANCHOR_GAP,
    hoverDelay: TOOLTIP_HOVER_DELAY,
    paddingInline: TOOLTIP_PADDING_INLINE,
    paddingBlock: TOOLTIP_PADDING_BLOCK,
    blockGapSmall: TOOLTIP_BLOCK_GAP_SM,
    blockGapLarge: TOOLTIP_BLOCK_GAP_LG,
  },
  zIndex: {
    decoration: 1,
    slots: 2,
    labels: 3,
    count: 4,
    hover: 5,
    tooltip: 1000,
  },
} as const;

const tooltipDimensionAtScale = (value: number, scale: number) =>
  `${Math.max(1, Math.round((value * scale) / GUI_SCALE))}px`;

type ThemeVariables = CSSProperties & Record<`--${string}`, string | number>;

export const minecraftThemeVariables: ThemeVariables = {
  "--mc-scale": GUI_SCALE,
  "--mc-px": `${GUI_SCALE}px`,
  "--mc-slot-size": `${SLOT_SIZE * GUI_SCALE}px`,
  "--mc-slot-padding": `${SLOT_PADDING * GUI_SCALE}px`,
  "--mc-slot-content": `${SLOT_CONTENT_SIZE * GUI_SCALE}px`,
  "--mc-slot-gap": `${SLOT_GAP * GUI_SCALE}px`,
  "--mc-sprite-slot-n": String(2 / GUI_SCALE),
  "--mc-font": FONT_FAMILY_MC,
  "--mc-font-label": `${FONT_SIZE_LABEL * GUI_SCALE}px`,
  "--mc-font-tooltip": `${FONT_SIZE_TOOLTIP * GUI_SCALE}px`,
  "--mc-font-title": `${FONT_SIZE_TITLE * GUI_SCALE}px`,
  "--mc-line-tooltip": `${LINE_HEIGHT_TOOLTIP * GUI_SCALE}px`,
  "--mc-tooltip-line-box": `${TOOLTIP_LINE_BOX * GUI_SCALE}px`,
  "--mc-tooltip-baseline-offset": `${TOOLTIP_BASELINE_OFFSET}px`,
  "--mc-black": minecraftColors.black,
  "--mc-white": minecraftColors.white,
  "--mc-gray": minecraftColors.gray,
  "--mc-dark-gray": minecraftColors.darkGray,
  "--mc-red": minecraftColors.red,
  "--mc-gold": minecraftColors.gold,
  "--mc-yellow": minecraftColors.yellow,
  "--mc-green": minecraftColors.green,
  "--mc-aqua": minecraftColors.aqua,
  "--mc-blue": minecraftColors.blue,
  "--mc-purple": minecraftColors.lightPurple,
  "--mc-dark-purple": minecraftColors.darkPurple,
  "--mc-gui-bg": "#c6c6c6",
  "--mc-gui-light": "#ffffff",
  "--mc-gui-mid-light": "#dbdbdb",
  "--mc-gui-shadow": "#8b8b8b",
  "--mc-gui-dark": "#555555",
  "--mc-gui-deep": "#373737",
  "--mc-slot-bg": "#8b8b8b",
  "--mc-slot-hover": "#a0a0a0",
  "--mc-app-surface": interfaceColors.appSurface,
  "--mc-app-grid": interfaceColors.appGrid,
  "--mc-window-label": interfaceColors.windowLabel,
  "--mc-window-drop-shadow": interfaceColors.windowDropShadow,
  "--mc-player-preview": interfaceColors.playerPreview,
  "--mc-player-preview-inset": interfaceColors.playerPreviewInset,
  "--mc-player-skin": interfaceColors.playerSkin,
  "--mc-player-shirt": interfaceColors.playerShirt,
  "--mc-player-pants": interfaceColors.playerPants,
  "--mc-panel-surface": interfaceColors.panelSurface,
  "--mc-panel-highlight": interfaceColors.panelHighlight,
  "--mc-panel-shadow": interfaceColors.panelShadow,
  "--mc-hypixel-window-text": interfaceColors.hypixelWindowText,
  "--mc-slot-corner": interfaceColors.slotCorner,
  "--mc-slot-hover-dark": interfaceColors.slotHoverDark,
  "--mc-slot-hover-mid": interfaceColors.slotHoverMid,
  "--mc-slot-hover-light": interfaceColors.slotHoverLight,
  "--mc-slot-highlight": interfaceColors.slotHighlight,
  "--mc-tooltip-surface": tooltipColors.surface,
  "--mc-tooltip-surface-overlay": tooltipColors.surfaceOverlay,
  "--mc-tooltip-border": tooltipColors.border,
  "--mc-tooltip-outline": tooltipColors.outline,
  "--mc-tooltip-shadow": tooltipColors.shadow,
  "--mc-glint-color": GLINT_COLOR,
  "--mc-glint-speed": GLINT_SPEED,
  "--mc-glint-angle": GLINT_ANGLE,
  "--mc-glint-deep": interfaceColors.glintDeep,
  "--mc-glint-light": interfaceColors.glintLight,
  "--mc-glint-wave-a": interfaceColors.glintWaveA,
  "--mc-glint-wave-b": interfaceColors.glintWaveB,
  "--mc-debug-grid": interfaceColors.debugGrid,
  "--mc-z-decoration": minecraftGui.zIndex.decoration,
  "--mc-z-slots": minecraftGui.zIndex.slots,
  "--mc-z-labels": minecraftGui.zIndex.labels,
  "--mc-z-count": minecraftGui.zIndex.count,
  "--mc-z-hover": minecraftGui.zIndex.hover,
  "--mc-z-tooltip": minecraftGui.zIndex.tooltip,
  "--mc-tooltip-space-1": `${GUI_SCALE}px`,
  "--mc-tooltip-space-2": `${2 * GUI_SCALE}px`,
  "--mc-tooltip-space-3": `${3 * GUI_SCALE}px`,
  "--mc-tooltip-space-4": `${4 * GUI_SCALE}px`,
  "--mc-tooltip-space-6": `${6 * GUI_SCALE}px`,
  "--mc-tooltip-space-8": `${8 * GUI_SCALE}px`,
  "--mc-tooltip-line-gap": `${TOOLTIP_LINE_GAP}px`,
  "--mc-tooltip-line-height-unit": `${TOOLTIP_LINE_HEIGHT_UNIT * GUI_SCALE}px`,
  "--mc-tooltip-viewport-safe-gap": `${TOOLTIP_VIEWPORT_SAFE_GAP * GUI_SCALE}px`,
  "--mc-tooltip-padding-inline": `${TOOLTIP_PADDING_INLINE}px`,
  "--mc-tooltip-padding-block": `${TOOLTIP_PADDING_BLOCK}px`,
  "--mc-tooltip-group-gap": `${TOOLTIP_BLOCK_GAP_SM}px`,
  "--mc-tooltip-section-gap": `${TOOLTIP_BLOCK_GAP_LG}px`,
  "--mc-tooltip-border-width": `${TOOLTIP_BORDER_WIDTH * GUI_SCALE}px`,
  "--mc-tooltip-outline-width": `${TOOLTIP_OUTLINE_WIDTH * GUI_SCALE}px`,
};

export function createMinecraftThemeVariables(scale = GUI_SCALE): ThemeVariables {
  return {
    ...minecraftThemeVariables,
    "--mc-scale": scale,
    "--mc-px": `${scale}px`,
    "--mc-slot-size": `${SLOT_SIZE * scale}px`,
    "--mc-slot-padding": `${SLOT_PADDING * scale}px`,
    "--mc-slot-content": `${SLOT_CONTENT_SIZE * scale}px`,
    "--mc-slot-gap": `${SLOT_GAP * scale}px`,
    "--mc-sprite-slot-n": String(2 / scale),
    "--mc-font-label": `${FONT_SIZE_LABEL * scale}px`,
    "--mc-font-tooltip": `${FONT_SIZE_TOOLTIP * scale}px`,
    "--mc-font-title": `${FONT_SIZE_TITLE * scale}px`,
    "--mc-line-tooltip": `${LINE_HEIGHT_TOOLTIP * scale}px`,
    "--mc-tooltip-line-box": `${TOOLTIP_LINE_BOX * scale}px`,
    "--mc-tooltip-baseline-offset": `${TOOLTIP_BASELINE_OFFSET}px`,
    "--mc-tooltip-space-1": `${scale}px`,
    "--mc-tooltip-space-2": `${2 * scale}px`,
    "--mc-tooltip-space-3": `${3 * scale}px`,
    "--mc-tooltip-space-4": `${4 * scale}px`,
    "--mc-tooltip-space-6": `${6 * scale}px`,
    "--mc-tooltip-space-8": `${8 * scale}px`,
    "--mc-tooltip-line-gap": `${TOOLTIP_LINE_GAP}px`,
    "--mc-tooltip-line-height-unit": `${TOOLTIP_LINE_HEIGHT_UNIT * scale}px`,
    "--mc-tooltip-viewport-safe-gap": `${TOOLTIP_VIEWPORT_SAFE_GAP * scale}px`,
    "--mc-tooltip-padding-inline": tooltipDimensionAtScale(TOOLTIP_PADDING_INLINE, scale),
    "--mc-tooltip-padding-block": tooltipDimensionAtScale(TOOLTIP_PADDING_BLOCK, scale),
    "--mc-tooltip-group-gap": tooltipDimensionAtScale(TOOLTIP_BLOCK_GAP_SM, scale),
    "--mc-tooltip-section-gap": tooltipDimensionAtScale(TOOLTIP_BLOCK_GAP_LG, scale),
    "--mc-tooltip-border-width": `${TOOLTIP_BORDER_WIDTH * scale}px`,
    "--mc-tooltip-outline-width": `${TOOLTIP_OUTLINE_WIDTH * scale}px`,
  };
}
