export const spriteKeyByItemId: Record<string, string> = {
  "hypixel:aspect_of_the_void": "diamond-sword",
  "hypixel:hyperion": "netherite-sword",
  "hypixel:shadow_goggles": "leather-cap",
  "hypixel:storm_chestplate": "diamond-chestplate",
  "hypixel:implosion_scroll": "enchanted-book",
  "minecraft:apple": "apple",
  "minecraft:arrow": "arrow",
  "minecraft:book_and_quill": "book-and-quill",
  "minecraft:bow": "bow",
  "minecraft:crafting_table": "crafting-table",
  "minecraft:diamond": "diamond",
  "minecraft:diamond_boots": "diamond-boots",
  "minecraft:diamond_pickaxe": "diamond-pickaxe",
  "minecraft:diamond_sword": "diamond-sword",
  "minecraft:enchanted_book": "enchanted-book",
  "minecraft:ender_pearl": "ender-pearl",
  "minecraft:golden_apple": "golden-apple",
  "minecraft:iron_chestplate": "iron-chestplate",
  "minecraft:iron_helmet": "iron-helmet",
  "minecraft:iron_leggings": "iron-leggings",
  "minecraft:nether_star": "nether-star",
  "minecraft:netherite_sword": "netherite-sword",
  "minecraft:oak_log": "oak-log",
  "minecraft:stick": "stick",
};

export function getSpriteKey(itemId: string) {
  return spriteKeyByItemId[itemId] ?? "barrier";
}

export function normalizeSpriteKey(iconKey: string) {
  return iconKey.trim().toLowerCase().replaceAll("_", "-");
}
