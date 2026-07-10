# Minecraft UI Framework

A React and TypeScript playground that recreates Minecraft Java Edition UI with componentized primitives. It renders sprite-backed inventory slots, data-driven item stacks, keyboard-accessible hover tooltips, crafting layouts, and a Hypixel-style item panel with fixed, vanilla-inspired proportions. It is a personal recreation and demo, not a published component library.

## Included Demos

- Player inventory with armor, offhand, crafting slots, a main inventory, and a hotbar.
- Crafting table with a 3x3 crafting grid and result slot.
- Hypixel-style item panel that embeds a detailed Hyperion tooltip.
- Tooltip rhythm playground with grouped content, raw text, a baseline grid, computed metrics, and an optional side-by-side reference image.

## Stack

- React 19, TypeScript, and Vite.
- pnpm 10.13.1.
- Docker multi-stage build with Nginx for production and a Vite development target.
- `minecraft-items-css` for item sprite mappings.

## Run Locally

Install dependencies and start the Vite development server:

```bash
corepack enable
pnpm install --frozen-lockfile
pnpm dev
```

Create a production build and preview it locally:

```bash
pnpm build
pnpm preview
```

## Run With Docker

Build and run the production image. The default host port range is `5173-5183` and is mapped to Nginx port `80`.

```bash
docker compose build
FRONTEND_PORT_RANGE=5173-5183 docker compose up -d
```

Start the development profile with live source mounting:

```bash
FRONTEND_DEV_PORT=5173 docker compose --profile dev up minecraft-ui-dev
```

## Tooltip Example

Tooltip content is modeled as semantic groups, so item text and spacing are data-driven rather than hardcoded per item:

```tsx
import type { TooltipGroup } from "./core/tooltipTypes";
import { MinecraftTooltip } from "./components/tooltip/MinecraftTooltip";

const groups: TooltipGroup[] = [
  {
    id: "header",
    kind: "header",
    lines: [{ type: "line", tone: "rarity", rarity: "legendary", segments: [{ text: "Hyperion" }] }],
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
    ],
  },
];

<MinecraftTooltip groups={groups} />;
```

`MinecraftTooltip` also accepts direct `content` nodes or `richText` for whitespace-preserving single-tone text. The full API and additional examples are available in [`docs/Tooltip API.md`](docs/Tooltip%20API.md).

For viewport-constrained placement, opt in to the safe overflow strategy:

```tsx
<MinecraftTooltip
  groups={groups}
  overflowStrategy="viewport-safe"
  viewportSafeInlineSize="calc(100vw - 24px)"
/>
```

## Sprite Example

The reusable `SpriteIcon` renders an item from the included sprite sheet and can show the enchanted glint:

```tsx
import { SpriteIcon } from "./sprites/SpriteIcon";

<SpriteIcon enchanted iconKey="minecraft:diamond_sword" size="slot" title="Diamond Sword" />;
```

Inventory data in [`src/data/items.ts`](src/data/items.ts) maps each item identifier to an icon key and grouped tooltip data. [`src/data/inventories.ts`](src/data/inventories.ts) supplies the demo slot states.

## Optional Tooltip Reference

The tooltip playground can display a target image next to the rendered primitive. Set this local Vite variable in `.env.local` before starting the server:

```dotenv
VITE_TOOLTIP_REFERENCE_IMAGE=https://example.com/minecraft-tooltip-reference.png
```

`.env.local` is intentionally ignored and must not contain credentials or private URLs.

## Included Resources

- `public/minecraft-items-spritesheet.png` is the local item atlas used by the sprite icon components.
- `public/fonts/` contains the regular, bold, and italic Minecraft font assets used by the UI. Its [`README`](public/fonts/README.md) records the upstream source; review that source's license and terms before redistributing the fonts.
- The `minecraft-items-css` dependency provides the CSS sprite mappings used with the atlas.
- [`docs/Sistema de diseno reutilizable_ Tooltip de item es.md`](docs/Sistema%20de%20dise%C3%B1o%20reutilizable_%20Tooltip%20de%20%C3%ADtem%20es.md) documents the visual and composition principles behind the tooltip primitive.

## Project Structure

```text
src/
  components/    Reusable inventory, window, tooltip, and demo view components
  core/          Shared UI tokens and TypeScript domain types
  data/          Item catalog and demo inventory state
  layouts/       Data-driven positions for inventory and panel layouts
  sprites/       Sprite map, CSS atlas bindings, and SpriteIcon
  tooltip/       Tooltip positioning portal and interaction hook
public/
  fonts/         Minecraft font assets and source note
  minecraft-items-spritesheet.png
docs/            Tooltip API and visual system documentation
```

## Validation

The project currently exposes a production build check:

```bash
pnpm build
```
