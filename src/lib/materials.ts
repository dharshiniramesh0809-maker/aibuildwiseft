import cementImg from "@/assets/cement.jpg";
import steelImg from "@/assets/steel.jpg";
import bricksImg from "@/assets/bricks.jpg";
import sandImg from "@/assets/sand.jpg";
import blueMetalImg from "@/assets/blue-metal.jpg";
import tilesImg from "@/assets/tiles.jpg";

/*
 * Configurable price sheet.
 * Every price below is an illustrative sample, not a verified market rate.
 * Edit the values and PRICE_SHEET dates here when a real rate sheet is available.
 */
export const PRICE_SHEET = {
  updated: "2026-12-15",
  previous: "2026-11-15",
  label: "Sample rate sheet",
  disclaimer:
    "Sample prices for illustration only. They are not verified current market prices and are not adjusted for your city.",
} as const;

export const MATERIAL_IDS = ["cement", "steel", "bricks", "sand", "blue-metal", "tiles"] as const;
export type MaterialId = (typeof MATERIAL_IDS)[number];
export type Tier = "low" | "medium" | "high";

export const TIER_LABELS: Record<Tier, { name: string; note: string }> = {
  low: { name: "Low Standard", note: "Budget-friendly, economical, basic quality" },
  medium: { name: "Medium Standard", note: "Standard quality, moderate pricing, popular brands" },
  high: { name: "High Standard", note: "Premium quality, premium brands, higher pricing" },
};

export interface TierOption {
  tier: Tier;
  product: string;
  brands: string[];
  price: number;
  previousPrice: number;
}

export interface Material {
  id: MaterialId;
  name: string;
  image: string;
  short: string;
  description: string;
  uses: string[];
  typesLabel: string;
  types: string[];
  brands: string[];
  unit: string;
  unitShort: string;
  tiers: [TierOption, TierOption, TierOption];
}

export const MATERIALS: Material[] = [
  {
    id: "cement",
    name: "Cement",
    image: cementImg,
    short: "The binding material that holds concrete, mortar and plaster together.",
    description:
      "Cement is a fine grey powder that hardens when mixed with water. It binds sand and stone into concrete for foundations, columns, beams and slabs, and into mortar for brickwork and plastering.",
    uses: ["Concrete for foundations, columns and slabs", "Mortar for brick walls", "Plastering and flooring"],
    typesLabel: "Cement types",
    types: ["OPC 43 Grade", "OPC 53 Grade", "PPC (Portland Pozzolana)", "PSC (Portland Slag)"],
    brands: ["UltraTech", "ACC", "Ambuja", "Ramco", "Dalmia", "Regional brands"],
    unit: "50 kg bag",
    unitShort: "bag",
    tiers: [
      { tier: "low", product: "PPC, regional brand", brands: ["Regional brands"], price: 350, previousPrice: 340 },
      { tier: "medium", product: "PPC / OPC 43", brands: ["Ramco", "Dalmia"], price: 400, previousPrice: 395 },
      { tier: "high", product: "OPC 53 premium", brands: ["UltraTech", "ACC", "Ambuja"], price: 450, previousPrice: 455 },
    ],
  },
  {
    id: "steel",
    name: "Steel",
    image: steelImg,
    short: "TMT bars that give concrete structures their strength.",
    description:
      "Steel reinforcement bars (TMT bars) are placed inside concrete to carry tension. They are used in footings, columns, beams and roof slabs so the building can safely carry loads.",
    uses: ["Reinforcement for columns and beams", "Roof and floor slabs", "Footings and lintels"],
    typesLabel: "Steel grades",
    types: ["Fe 415", "Fe 500", "Fe 500D", "Fe 550D"],
    brands: ["Tata Tiscon", "JSW Neosteel", "SAIL", "Vizag Steel", "Local re-rolled"],
    unit: "kg",
    unitShort: "kg",
    tiers: [
      { tier: "low", product: "Fe 500, local re-rolled", brands: ["Local re-rolled"], price: 58, previousPrice: 57 },
      { tier: "medium", product: "Fe 500 / Fe 500D", brands: ["SAIL", "Vizag Steel"], price: 65, previousPrice: 66 },
      { tier: "high", product: "Fe 550D premium", brands: ["Tata Tiscon", "JSW Neosteel"], price: 72, previousPrice: 70 },
    ],
  },
  {
    id: "bricks",
    name: "Bricks",
    image: bricksImg,
    short: "Building blocks for walls, partitions and compound walls.",
    description:
      "Bricks are stacked with mortar to build load-bearing and partition walls. Different brick types vary in strength, weight, insulation and cost.",
    uses: ["External and internal walls", "Compound walls", "Partitions and parapets"],
    typesLabel: "Brick types",
    types: ["Red clay bricks", "Wire-cut bricks", "Fly ash bricks", "AAC blocks", "Solid concrete blocks"],
    brands: ["Local kilns", "Fly ash brick units", "Wire-cut brick makers"],
    unit: "brick",
    unitShort: "brick",
    tiers: [
      { tier: "low", product: "Country red clay brick", brands: ["Local kilns"], price: 7, previousPrice: 7 },
      { tier: "medium", product: "Fly ash brick", brands: ["Fly ash brick units"], price: 9, previousPrice: 8.5 },
      { tier: "high", product: "Wire-cut brick", brands: ["Wire-cut brick makers"], price: 12, previousPrice: 12 },
    ],
  },
  {
    id: "sand",
    name: "Sand",
    image: sandImg,
    short: "Fine aggregate for concrete, brick mortar and plastering.",
    description:
      "Sand fills the gaps between stones in concrete and gives mortar and plaster a smooth, workable finish. M-Sand is crushed from rock; river sand is collected from river beds.",
    uses: ["Concrete mix", "Brickwork mortar", "Wall plastering"],
    typesLabel: "Sand types",
    types: ["M-Sand (manufactured sand)", "P-Sand (plastering sand)", "River sand"],
    brands: ["Local quarries", "Approved M-Sand units", "River sand suppliers"],
    unit: "cubic foot (cft)",
    unitShort: "cft",
    tiers: [
      { tier: "low", product: "M-Sand", brands: ["Local quarries"], price: 50, previousPrice: 48 },
      { tier: "medium", product: "P-Sand", brands: ["Approved M-Sand units"], price: 60, previousPrice: 60 },
      { tier: "high", product: "River sand", brands: ["River sand suppliers"], price: 90, previousPrice: 95 },
    ],
  },
  {
    id: "blue-metal",
    name: "Blue Metal",
    image: blueMetalImg,
    short: "Crushed stone (coarse aggregate) that gives concrete its body.",
    description:
      "Blue metal is crushed hard stone used as coarse aggregate. It makes up most of the volume of concrete and gives it strength. Different sizes suit different parts of the building.",
    uses: ["Reinforced concrete (20 mm)", "Foundation and flooring base (40 mm)", "Thin concrete sections (12 mm)"],
    typesLabel: "Aggregate sizes",
    types: ["6 mm (chips)", "12 mm", "20 mm", "40 mm"],
    brands: ["Local crushers", "Quarry suppliers"],
    unit: "cubic foot (cft)",
    unitShort: "cft",
    tiers: [
      { tier: "low", product: "40 mm aggregate", brands: ["Local crushers"], price: 35, previousPrice: 34 },
      { tier: "medium", product: "20 mm aggregate", brands: ["Quarry suppliers"], price: 42, previousPrice: 42 },
      { tier: "high", product: "12 mm washed aggregate", brands: ["Quarry suppliers"], price: 46, previousPrice: 45 },
    ],
  },
  {
    id: "tiles",
    name: "Tiles",
    image: tilesImg,
    short: "Finishing material for floors, bathrooms and kitchen walls.",
    description:
      "Tiles give floors and walls a durable, easy-to-clean finish. They come in many sizes, materials and designs for living rooms, bathrooms, kitchens and outdoor areas.",
    uses: ["Floor finishing", "Bathroom and kitchen walls", "Outdoor and parking areas"],
    typesLabel: "Tile types",
    types: ["Ceramic", "Vitrified", "Glazed vitrified (GVT)", "Porcelain", "Anti-skid"],
    brands: ["Kajaria", "Somany", "Johnson", "Orientbell", "Regional brands"],
    unit: "square foot (sq ft)",
    unitShort: "sq ft",
    tiers: [
      { tier: "low", product: "Ceramic floor tile", brands: ["Regional brands"], price: 35, previousPrice: 35 },
      { tier: "medium", product: "Vitrified tile", brands: ["Somany", "Johnson", "Orientbell"], price: 60, previousPrice: 58 },
      { tier: "high", product: "Glazed vitrified (GVT)", brands: ["Kajaria", "Somany"], price: 110, previousPrice: 105 },
    ],
  },
];

export function isMaterialId(value: unknown): value is MaterialId {
  return typeof value === "string" && (MATERIAL_IDS as readonly string[]).includes(value);
}

export function getMaterial(id: MaterialId): Material {
  const found = MATERIALS.find((m) => m.id === id);
  if (!found) throw new Error(`Unknown material: ${id}`);
  return found;
}

export function tierOption(material: Material, tier: Tier): TierOption {
  const index = tier === "low" ? 0 : tier === "medium" ? 1 : 2;
  return material.tiers[index];
}

export function formatRupees(value: number): string {
  return `₹${value.toLocaleString("en-IN", { maximumFractionDigits: value < 100 && value % 1 !== 0 ? 2 : 0 })}`;
}

export function formatDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}
