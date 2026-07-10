import { hypixelPanelState } from "../../data/inventories";
import { items } from "../../data/items";
import { minecraftGui } from "../../core/tokens";
import {
  hypixelAttributeLayout,
  hypixelDetailsRegion,
  hypixelFeaturedLayout,
  hypixelPanelWindow,
} from "../../layouts/hypixelPanel";
import { InventoryGrid } from "../inventory/InventoryGrid";
import { SingleSlot } from "../inventory/SingleSlot";
import { MinecraftTooltip } from "../tooltip/MinecraftTooltip";
import { MinecraftWindow } from "../window/MinecraftWindow";
import { WindowRegion } from "../window/WindowRegion";
import panelStyles from "./HypixelPanelView.module.css";
import styles from "./ViewShell.module.css";

const featuredItem = items["hypixel:hyperion"];

export function HypixelPanelView() {
  return (
    <article className={styles.view}>
      <h2 className={styles.title}>Hypixel Item Panel</h2>
      <MinecraftWindow className={panelStyles.window} definition={hypixelPanelWindow}>
        <SingleSlot items={items} layout={hypixelFeaturedLayout} state={hypixelPanelState} />
        <InventoryGrid items={items} layout={hypixelAttributeLayout} state={hypixelPanelState} />
        <WindowRegion region={hypixelDetailsRegion}>
          <MinecraftTooltip
            embedded
            groups={featuredItem.tooltip}
            overflowStrategy="viewport-safe"
            viewportSafeInlineSize={`${hypixelDetailsRegion.width * minecraftGui.scale}px`}
          />
        </WindowRegion>
      </MinecraftWindow>
    </article>
  );
}
