import { CraftingTableView } from "./components/views/CraftingTableView";
import { HypixelPanelView } from "./components/views/HypixelPanelView";
import { PlayerInventoryView } from "./components/views/PlayerInventoryView";
import { TooltipPlayground } from "./components/views/TooltipPlayground";
import styles from "./App.module.css";

export default function App() {
  return (
    <main className={styles.app}>
      <header className={styles.header}>
        <p className={styles.eyebrow}>Reusable Java Edition UI primitives</p>
        <h1>Minecraft Inventory Framework</h1>
        <p>Fixed vanilla proportions, sprite-backed items, keyboard tooltips, and data-driven glint.</p>
      </header>

      <section className={styles.gallery} aria-label="Minecraft inventory framework demos">
        <PlayerInventoryView />
        <CraftingTableView />
        <HypixelPanelView />
        <TooltipPlayground />
      </section>
    </main>
  );
}
