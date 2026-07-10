import type { ItemCatalog } from "../core/types";
import type {
  Rarity,
  TextSegment,
  TooltipGroup,
  TooltipGroupKind,
  TooltipLine,
  TooltipTone,
} from "../core/tooltipTypes";
import { getSpriteKey } from "../sprites/SpriteMap";

function line(
  segments: TextSegment[],
  tone: TooltipTone = "secondary",
  rarity?: Rarity,
): TooltipLine {
  return { type: "line", segments, tone, rarity };
}

function textLine(text: string, tone: TooltipTone = "secondary", rarity?: Rarity): TooltipLine {
  return line([{ text, tone }], tone, rarity);
}

function group(
  id: string,
  kind: TooltipGroupKind,
  lines: TooltipLine[],
  spacingBefore: TooltipGroup["spacingBefore"] = "none",
): TooltipGroup {
  return { id, kind, lines, spacingBefore };
}

function title(text: string, rarity?: Rarity): TooltipLine {
  return rarity ? textLine(text, "rarity", rarity) : textLine(text, "primary");
}

function classification(rarity: Rarity, label = `${rarity.toUpperCase()} ITEM`): TooltipLine {
  return textLine(label, "rarity", rarity);
}

function stat(label: string, value: string, tone: TooltipTone): TooltipLine {
  return line(
    [
      { text: `${label}: `, tone: "secondary" },
      { text: value, tone },
    ],
    "secondary",
  );
}

function item(id: string, tooltip: TooltipGroup[]) {
  return { id, iconKey: getSpriteKey(id), tooltip };
}

function simpleItem(id: string, name: string, rarity: Rarity) {
  return item(id, [
    group("header", "header", [title(name, rarity)]),
    group("classification", "classification", [classification(rarity)], "section"),
  ]);
}

export const items = {
  "hypixel:hyperion": item("hypixel:hyperion", [
    group("header", "header", [title("Hyperion", "legendary")]),
    group(
      "stats",
      "stats",
      [
        stat("Damage", "+260", "danger"),
        stat("Strength", "+150", "danger"),
        stat("Intelligence", "+350", "resource"),
      ],
      "group",
    ),
    group(
      "ability",
      "ability",
      [
        line([
          { text: "Item Ability: ", tone: "ability" },
          { text: "Wither Impact", tone: "ability" },
          { text: " RIGHT CLICK", tone: "highlight" },
        ]),
        textLine("Teleport 10 blocks ahead, implode nearby", "secondary"),
        textLine("enemies, and gain a wither shield.", "secondary"),
        stat("Mana Cost", "300", "resource"),
        stat("Cooldown", "5s", "positive"),
      ],
      "section",
    ),
    group(
      "notice",
      "notice",
      [textLine("This item can be reforged!", "positive")],
      "section",
    ),
    group(
      "classification",
      "classification",
      [classification("legendary", "LEGENDARY DUNGEON SWORD")],
      "section",
    ),
  ]),
  "hypixel:aspect_of_the_void": item("hypixel:aspect_of_the_void", [
    group("header", "header", [title("Aspect of the Void", "epic")]),
    group("stats", "stats", [stat("Damage", "+120", "danger"), stat("Strength", "+100", "danger")], "group"),
    group(
      "ability",
      "ability",
      [
        line([
          { text: "Item Ability: ", tone: "ability" },
          { text: "Instant Transmission", tone: "ability" },
          { text: " RIGHT CLICK", tone: "highlight" },
        ]),
        textLine("Teleport 8 blocks ahead of you and", "secondary"),
        textLine("gain +50 Speed for 3 seconds.", "secondary"),
        stat("Mana Cost", "45", "resource"),
        stat("Cooldown", "1s", "positive"),
      ],
      "section",
    ),
    group("classification", "classification", [classification("epic")], "section"),
  ]),
  "hypixel:implosion_scroll": item("hypixel:implosion_scroll", [
    group("header", "header", [title("Implosion", "legendary")]),
    group(
      "description",
      "description",
      [textLine("Ability Scroll", "ability"), textLine("Applies Implosion to a Necron's Blade.", "secondary")],
      "group",
    ),
    group("classification", "classification", [classification("legendary", "LEGENDARY ABILITY SCROLL")], "section"),
  ]),
  "hypixel:shadow_goggles": item("hypixel:shadow_goggles", [
    group("header", "header", [title("Shadow Goggles", "epic")]),
    group("stats", "stats", [stat("Intelligence", "+70", "resource"), stat("Ability Damage", "+25", "danger")], "group"),
    group("classification", "classification", [classification("epic", "EPIC DUNGEON HELMET")], "section"),
  ]),
  "hypixel:storm_chestplate": item("hypixel:storm_chestplate", [
    group("header", "header", [title("Storm's Chestplate", "legendary")]),
    group(
      "stats",
      "stats",
      [stat("Health", "+240", "danger"), stat("Defense", "+280", "positive"), stat("Intelligence", "+200", "resource")],
      "group",
    ),
    group("classification", "classification", [classification("legendary", "LEGENDARY DUNGEON CHESTPLATE")], "section"),
  ]),
  "minecraft:diamond_sword": item("minecraft:diamond_sword", [
    group("header", "header", [title("Diamond Sword", "rare")]),
    group("stats", "stats", [stat("Attack Damage", "+7", "danger"), stat("Attack Speed", "1.6", "primary")], "group"),
    group("classification", "classification", [classification("rare")], "section"),
  ]),
  "minecraft:netherite_sword": item("minecraft:netherite_sword", [
    group("header", "header", [title("Netherite Sword", "epic")]),
    group("stats", "stats", [stat("Attack Damage", "+8", "danger")], "group"),
    group("classification", "classification", [classification("epic")], "section"),
  ]),
  "minecraft:diamond_pickaxe": item("minecraft:diamond_pickaxe", [
    group("header", "header", [title("Diamond Pickaxe", "rare")]),
    group("description", "description", [textLine("Efficiency IV"), textLine("Unbreaking III")], "group"),
    group("classification", "classification", [classification("rare")], "section"),
  ]),
  "minecraft:enchanted_book": item("minecraft:enchanted_book", [
    group("header", "header", [title("Enchanted Book", "rare")]),
    group("description", "description", [textLine("Sharpness V"), textLine("Increases attack damage.", "muted")], "group"),
    group("classification", "classification", [classification("rare")], "section"),
  ]),
  "minecraft:golden_apple": item("minecraft:golden_apple", [
    group("header", "header", [title("Golden Apple", "rare")]),
    group("description", "description", [textLine("Grants Absorption and Regeneration.")], "group"),
    group("classification", "classification", [classification("rare")], "section"),
  ]),
  "minecraft:diamond": simpleItem("minecraft:diamond", "Diamond", "rare"),
  "minecraft:oak_log": simpleItem("minecraft:oak_log", "Oak Log", "common"),
  "minecraft:stick": simpleItem("minecraft:stick", "Stick", "common"),
  "minecraft:crafting_table": simpleItem("minecraft:crafting_table", "Crafting Table", "common"),
  "minecraft:bow": item("minecraft:bow", [
    group("header", "header", [title("Bow", "uncommon")]),
    group("description", "description", [textLine("Power III")], "group"),
    group("classification", "classification", [classification("uncommon")], "section"),
  ]),
  "minecraft:arrow": simpleItem("minecraft:arrow", "Arrow", "common"),
  "minecraft:ender_pearl": item("minecraft:ender_pearl", [
    group("header", "header", [title("Ender Pearl", "uncommon")]),
    group("stats", "stats", [stat("Cooldown", "1s", "positive")], "group"),
    group("classification", "classification", [classification("uncommon")], "section"),
  ]),
  "minecraft:apple": simpleItem("minecraft:apple", "Apple", "common"),
  "minecraft:iron_helmet": item("minecraft:iron_helmet", [
    group("header", "header", [title("Iron Helmet", "common")]),
    group("stats", "stats", [stat("Armor", "+2", "primary")], "group"),
    group("classification", "classification", [classification("common")], "section"),
  ]),
  "minecraft:iron_chestplate": item("minecraft:iron_chestplate", [
    group("header", "header", [title("Iron Chestplate", "common")]),
    group("stats", "stats", [stat("Armor", "+6", "primary")], "group"),
    group("classification", "classification", [classification("common")], "section"),
  ]),
  "minecraft:iron_leggings": item("minecraft:iron_leggings", [
    group("header", "header", [title("Iron Leggings", "common")]),
    group("stats", "stats", [stat("Armor", "+5", "primary")], "group"),
    group("classification", "classification", [classification("common")], "section"),
  ]),
  "minecraft:diamond_boots": item("minecraft:diamond_boots", [
    group("header", "header", [title("Diamond Boots", "rare")]),
    group("stats", "stats", [stat("Armor", "+3", "primary")], "group"),
    group("classification", "classification", [classification("rare")], "section"),
  ]),
} satisfies ItemCatalog;
