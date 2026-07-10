import type { RichTooltipTextProps } from "./RichTooltipText";
import type { TooltipGroup } from "../../core/tooltipTypes";

export interface TooltipFixture {
  id: string;
  label: string;
  groups?: TooltipGroup[];
  richText?: RichTooltipTextProps;
}

export const aspectOfTheVoidFixture: TooltipGroup[] = [
  {
    id: "header",
    kind: "header",
    spacingBefore: "none",
    lines: [
      {
        id: "name",
        type: "line",
        tone: "rarity",
        rarity: "epic",
        segments: [{ text: "Aspect of the Void" }],
      },
    ],
  },
  {
    id: "stats",
    kind: "stats",
    spacingBefore: "group",
    lines: [
      {
        id: "damage",
        type: "line",
        segments: [
          { text: "Damage: ", tone: "secondary" },
          { text: "+120", tone: "danger" },
        ],
      },
      {
        id: "strength",
        type: "line",
        segments: [
          { text: "Strength: ", tone: "secondary" },
          { text: "+100", tone: "danger" },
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
        id: "ability-name",
        type: "line",
        segments: [
          { text: "Item Ability: Instant Transmission ", tone: "ability" },
          { text: "RIGHT CLICK", tone: "highlight" },
        ],
      },
      {
        id: "ability-description-one",
        type: "line",
        tone: "secondary",
        segments: [{ text: "Teleport 8 blocks ahead of you and" }],
      },
      {
        id: "ability-description-two",
        type: "line",
        tone: "secondary",
        segments: [{ text: "gain +50 Speed for 3 seconds." }],
      },
      {
        id: "mana-cost",
        type: "line",
        segments: [
          { text: "Mana Cost: ", tone: "secondary" },
          { text: "45", tone: "resource" },
        ],
      },
      {
        id: "cooldown",
        type: "line",
        segments: [
          { text: "Cooldown: ", tone: "secondary" },
          { text: "1s", tone: "positive" },
        ],
      },
    ],
  },
  {
    id: "classification",
    kind: "classification",
    spacingBefore: "section",
    lines: [
      {
        id: "rarity",
        type: "line",
        tone: "rarity",
        rarity: "epic",
        segments: [{ text: "EPIC ITEM" }],
      },
    ],
  },
];

const shortFixture: TooltipGroup[] = [
  {
    id: "header",
    kind: "header",
    lines: [{ id: "name", type: "line", tone: "primary", segments: [{ text: "Diamond" }] }],
  },
];

const longLineFixture: TooltipGroup[] = [
  {
    id: "header",
    kind: "header",
    lines: [
      {
        id: "long-line",
        type: "line",
        tone: "secondary",
        segments: [
          {
            text: "This authored line intentionally exceeds two hundred characters so vanilla mode proves that tooltip width follows the longest explicit line without automatic wrapping, truncation, responsive card constraints, or forced line breaks.",
          },
        ],
      },
    ],
  },
];

const hyperionFixture: TooltipGroup[] = [
  {
    id: "header",
    kind: "header",
    lines: [{ id: "name", type: "line", tone: "rarity", rarity: "legendary", segments: [{ text: "Hyperion" }] }],
  },
  {
    id: "stats",
    kind: "stats",
    spacingBefore: "group",
    lines: [
      { id: "damage", type: "line", segments: [{ text: "Damage: ", tone: "secondary" }, { text: "+260", tone: "danger" }] },
      { id: "strength", type: "line", segments: [{ text: "Strength: ", tone: "secondary" }, { text: "+150", tone: "danger" }] },
      { id: "intelligence", type: "line", segments: [{ text: "Intelligence: ", tone: "secondary" }, { text: "+350", tone: "resource" }] },
    ],
  },
  {
    id: "ability",
    kind: "ability",
    spacingBefore: "section",
    lines: [
      { id: "ability", type: "line", segments: [{ text: "Item Ability: Wither Impact ", tone: "ability" }, { text: "RIGHT CLICK", tone: "highlight" }] },
      { id: "description", type: "line", tone: "secondary", segments: [{ text: "Teleport 10 blocks ahead." }] },
      { id: "mana", type: "line", segments: [{ text: "Mana Cost: ", tone: "secondary" }, { text: "300", tone: "resource" }] },
      { id: "cooldown", type: "line", segments: [{ text: "Cooldown: ", tone: "secondary" }, { text: "5s", tone: "positive" }] },
    ],
  },
  {
    id: "notice",
    kind: "notice",
    spacingBefore: "section",
    lines: [{ id: "notice", type: "line", tone: "positive", segments: [{ text: "This item can be reforged!" }] }],
  },
  {
    id: "classification",
    kind: "classification",
    spacingBefore: "section",
    lines: [{ id: "classification", type: "line", tone: "rarity", rarity: "legendary", segments: [{ text: "LEGENDARY DUNGEON SWORD" }] }],
  },
];

export const tooltipFixtures: readonly TooltipFixture[] = [
  { id: "short", label: "Short", groups: shortFixture },
  { id: "aspect", label: "Aspect of the Void", groups: aspectOfTheVoidFixture },
  { id: "hyperion", label: "Hyperion", groups: hyperionFixture },
  { id: "long", label: "200-character line", groups: longLineFixture },
  {
    id: "rich",
    label: "Raw whitespace",
    richText: {
      tone: "secondary",
      preserveWhitespace: true,
      value: "Raw text:\n\nTabs\t\tTwo tabs\nSpaces:  one  two\nSymbols: % Ⅲ ✦ 😀",
    },
  },
];
