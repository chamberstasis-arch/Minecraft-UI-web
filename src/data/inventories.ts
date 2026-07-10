import type { InventoryState } from "../core/types";

export const playerInventoryState: InventoryState = {
  id: "demo-player",
  slots: {
    "armor-helmet": { itemId: "minecraft:iron_helmet" },
    "armor-chestplate": { itemId: "minecraft:iron_chestplate" },
    "armor-leggings": { itemId: "minecraft:iron_leggings" },
    "armor-boots": { itemId: "minecraft:diamond_boots", enchanted: true },
    offhand: { itemId: "minecraft:golden_apple", quantity: 8, enchanted: true },
    "player-craft-0": { itemId: "minecraft:oak_log", quantity: 4 },
    "player-craft-result": { itemId: "minecraft:crafting_table" },
    "inventory-0": { itemId: "minecraft:diamond", quantity: 32 },
    "inventory-1": { itemId: "minecraft:enchanted_book", enchanted: true },
    "inventory-2": { itemId: "minecraft:diamond_pickaxe", enchanted: true },
    "inventory-3": { itemId: "minecraft:oak_log", quantity: 64 },
    "inventory-8": { itemId: "minecraft:ender_pearl", quantity: 16 },
    "inventory-10": { itemId: "minecraft:bow", enchanted: true },
    "inventory-11": { itemId: "minecraft:arrow", quantity: 48 },
    "inventory-15": { itemId: "minecraft:apple", quantity: 6 },
    "inventory-22": { itemId: "minecraft:stick", quantity: 12 },
    "hotbar-0": { itemId: "hypixel:aspect_of_the_void", enchanted: true },
    "hotbar-1": { itemId: "minecraft:netherite_sword", enchanted: true },
    "hotbar-2": { itemId: "minecraft:diamond_pickaxe", enchanted: true },
    "hotbar-3": { itemId: "minecraft:bow", enchanted: true },
    "hotbar-4": { itemId: "minecraft:golden_apple", quantity: 3, enchanted: true },
    "hotbar-8": { itemId: "minecraft:ender_pearl", quantity: 16 },
  },
};

export const craftingTableState: InventoryState = {
  id: "demo-crafting-table",
  slots: {
    "table-craft-0": { itemId: "minecraft:oak_log" },
    "table-craft-1": { itemId: "minecraft:oak_log" },
    "table-craft-3": { itemId: "minecraft:oak_log" },
    "table-craft-4": { itemId: "minecraft:oak_log" },
    "table-result": { itemId: "minecraft:crafting_table" },
    "table-inventory-0": { itemId: "minecraft:oak_log", quantity: 48 },
    "table-inventory-1": { itemId: "minecraft:stick", quantity: 12 },
    "table-inventory-2": { itemId: "minecraft:diamond", quantity: 7 },
    "table-inventory-9": { itemId: "minecraft:enchanted_book", enchanted: true },
    "table-inventory-17": { itemId: "minecraft:apple", quantity: 5 },
    "table-hotbar-0": { itemId: "minecraft:diamond_sword", enchanted: true },
    "table-hotbar-1": { itemId: "minecraft:diamond_pickaxe" },
    "table-hotbar-7": { itemId: "minecraft:arrow", quantity: 64 },
    "table-hotbar-8": { itemId: "minecraft:bow", enchanted: true },
  },
};

export const hypixelPanelState: InventoryState = {
  id: "demo-hypixel",
  slots: {
    "hypixel-featured": { itemId: "hypixel:hyperion", enchanted: true },
    "hypixel-attribute-0": { itemId: "hypixel:implosion_scroll", enchanted: true },
    "hypixel-attribute-1": { itemId: "hypixel:shadow_goggles", enchanted: true },
    "hypixel-attribute-2": { itemId: "hypixel:storm_chestplate", enchanted: true },
    "hypixel-attribute-3": { itemId: "minecraft:diamond", quantity: 64 },
    "hypixel-attribute-4": { itemId: "minecraft:enchanted_book", enchanted: true },
  },
};
