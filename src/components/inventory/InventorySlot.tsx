import type { ItemDefinition, ItemStack, SlotDefinition } from "../../core/types";
import { SpriteIcon } from "../../sprites/SpriteIcon";
import { useMinecraftTooltip } from "../../tooltip/useMinecraftTooltip";
import { TooltipContainer } from "../layout/TooltipContainer";
import { getTooltipTitle } from "../tooltip/tooltipUtils";
import styles from "./InventorySlot.module.css";
import { SlotHighlight } from "./SlotHighlight";

interface InventorySlotProps {
  definition: SlotDefinition;
  stack?: ItemStack;
  item?: ItemDefinition;
  onActivate?: (slot: SlotDefinition) => void;
}

export function InventorySlot({ definition, stack, item, onActivate }: InventorySlotProps) {
  const tooltip = useMinecraftTooltip<HTMLButtonElement>();
  const quantity = stack?.quantity ?? 1;
  const interactive = Boolean(item || onActivate);

  return (
    <>
      <button
        {...(item ? tooltip.triggerProps : {})}
        aria-label={
          item
            ? `${getTooltipTitle(item.tooltip)}${quantity > 1 ? `, ${quantity}` : ""}`
            : `${definition.label ?? definition.type} slot, empty`
        }
        className={styles.slot}
        data-interactive={interactive ? "true" : undefined}
        data-slot-type={definition.type}
        onClick={onActivate ? () => onActivate(definition) : undefined}
        tabIndex={interactive ? 0 : -1}
        type="button"
      >
        {item && stack ? (
          <span className={styles.stack}>
            <SpriteIcon enchanted={stack.enchanted} iconKey={item.iconKey} size="slot" />
            {quantity > 1 ? <span className={styles.count}>{quantity}</span> : null}
          </span>
        ) : null}
        <SlotHighlight className={styles.highlight} />
      </button>

      {item ? (
        <TooltipContainer
          anchorRect={tooltip.anchorRect}
          groups={item.tooltip}
          id={tooltip.id}
          open={tooltip.open}
        />
      ) : null}
    </>
  );
}
