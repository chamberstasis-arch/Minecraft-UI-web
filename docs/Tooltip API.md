# Tooltip API

## Grouped Tooltip Content

Use groups for normal Minecraft/Hypixel tooltips. Only group entry receives spacing; the contained lines remain compact.

```ts
const hyperionGroups: TooltipGroup[] = [
  {
    id: "header",
    kind: "header",
    lines: [
      {
        type: "line",
        tone: "rarity",
        rarity: "legendary",
        segments: [{ text: "Hyperion" }],
      },
    ],
  },
  {
    id: "stats",
    kind: "stats",
    spacingBefore: "group",
    lines: [
      {
        type: "line",
        segments: [
          { text: "Damage: ", tone: "secondary" },
          { text: "+260", tone: "danger" },
        ],
      },
      {
        type: "line",
        segments: [
          { text: "Strength: ", tone: "secondary" },
          { text: "+150", tone: "danger" },
        ],
      },
    ],
  },
  {
    id: "ability",
    kind: "ability",
    spacingBefore: "section",
    lines: [
      {
        type: "line",
        segments: [
          { text: "Item Ability: ", tone: "ability" },
          { text: "Wither Impact", tone: "ability" },
          { text: " RIGHT CLICK", tone: "highlight" },
        ],
      },
      { type: "line", segments: [{ text: "Teleport 10 blocks ahead.", tone: "secondary" }] },
      {
        type: "line",
        segments: [
          { text: "Mana Cost: ", tone: "secondary" },
          { text: "300", tone: "resource" },
        ],
      },
      {
        type: "line",
        segments: [
          { text: "Cooldown: ", tone: "secondary" },
          { text: "5s", tone: "positive" },
        ],
      },
    ],
  },
  {
    id: "notice",
    kind: "notice",
    spacingBefore: "section",
    lines: [{ type: "line", tone: "positive", segments: [{ text: "This item can be reforged!" }] }],
  },
  {
    id: "classification",
    kind: "classification",
    spacingBefore: "section",
    lines: [
      {
        type: "line",
        tone: "rarity",
        rarity: "legendary",
        segments: [{ text: "LEGENDARY DUNGEON SWORD" }],
      },
    ],
  },
];
```

```tsx
<MinecraftTooltip groups={hyperionGroups} />
```

## Direct Lines And Spacers

`TooltipContentRenderer` accepts direct nodes for a minimal ungrouped surface:

```ts
const content: TooltipContentNode[] = [
  { type: "line", tone: "primary", segments: [{ text: "Enchanted Book" }] },
  { type: "spacer", size: "section" },
  { type: "line", tone: "danger", segments: [{ text: "Requirement not met" }] },
];
```

`TooltipSpacer` sizes are deterministic: `line`, `group`, or `section`. Do not use empty paragraphs, `<br>`, or `\n\n` as layout.

## Fixed Raster Line Box

Every structured `TooltipLine` uses the same tokenized `--tooltip-line-box` for both `block-size` and `line-height`. At the current 3x GUI scale it is 24px, matching the existing 24px Mojangles font size without changing glyph scale. The baseline correction token is global and defaults to `0px`; it can be tuned once if a future font file needs it.

Adjacent related lines receive no margin, padding, min-height, or flex gap. Only `TooltipGroup.spacingBefore` can add 8px (`group`) or 16px (`section`) before a semantic group.

## Overflow

`overflowStrategy="vanilla"` is the default. It preserves intrinsic line width and has no maximum width or automatic wrapping. `viewport-safe` is the only constrained mode and must be selected explicitly.
