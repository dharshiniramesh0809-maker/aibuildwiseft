import { MATERIALS, tierOption, type MaterialId, type Tier } from "./materials";

export type Quality = "basic" | "standard" | "premium";
export type Bhk = 1 | 2 | 3 | 4 | 5;

/*
 * Configurable estimator rates. All values are approximate thumb rules,
 * not contractor quotations. Edit here to match local conditions.
 */
export const ESTIMATOR_CONFIG = {
  /** Construction cost per sq ft of built-up area (₹). */
  ratePerSqft: { basic: 1600, standard: 2000, premium: 2600 } satisfies Record<Quality, number>,
  /** Extra cost for each floor above the first (structure, lifting, staircase). */
  extraFloorFactor: 0.02,
  /** How the total splits. */
  shares: { material: 0.62, labour: 0.28, other: 0.1 },
  /** Material needed per sq ft of built-up area. */
  perSqft: {
    cement: 0.4,
    steel: 4,
    sand: 1.8,
    bricks: 8,
    "blue-metal": 1.35,
    tiles: 1.3,
  } satisfies Record<MaterialId, number>,
  /** Typical built-up area suggested for each house type (sq ft). */
  typicalArea: { 1: 600, 2: 1000, 3: 1500, 4: 2000, 5: 2600 } satisfies Record<Bhk, number>,
  qualityTier: { basic: "low", standard: "medium", premium: "high" } satisfies Record<Quality, Tier>,
} as const;

export const QUALITY_LABELS: Record<Quality, string> = {
  basic: "Low Budget / Basic Standard",
  standard: "Medium Budget / Standard",
  premium: "High Budget / Premium Standard",
};

export interface EstimateInput {
  bhk: Bhk;
  city: string;
  area: number;
  floors: number;
  quality: Quality;
  budget?: number;
}

export interface EstimateLine {
  id: MaterialId;
  name: string;
  quantity: number;
  unit: string;
  unitPrice: number;
  cost: number;
}

export interface Estimate {
  input: EstimateInput;
  ratePerSqft: number;
  floorMultiplier: number;
  total: number;
  materialCost: number;
  labourCost: number;
  otherCost: number;
  lines: EstimateLine[];
  otherMaterialsCost: number;
  /** Positive when the estimate is above the user's budget. */
  overBudgetBy?: number;
}

export function estimate(input: EstimateInput): Estimate {
  const cfg = ESTIMATOR_CONFIG;
  const ratePerSqft = cfg.ratePerSqft[input.quality];
  const floorMultiplier = 1 + cfg.extraFloorFactor * Math.max(0, input.floors - 1);
  const total = Math.round(input.area * ratePerSqft * floorMultiplier);
  const materialCost = Math.round(total * cfg.shares.material);
  const labourCost = Math.round(total * cfg.shares.labour);
  const otherCost = total - materialCost - labourCost;
  const tier = cfg.qualityTier[input.quality];

  const lines: EstimateLine[] = MATERIALS.map((m) => {
    const quantity = Math.ceil(Math.round(input.area * cfg.perSqft[m.id] * 100) / 100);
    const unitPrice = tierOption(m, tier).price;
    return { id: m.id, name: m.name, quantity, unit: m.unitShort, unitPrice, cost: Math.round(quantity * unitPrice) };
  });
  const listed = lines.reduce((sum, l) => sum + l.cost, 0);
  const result: Estimate = {
    input,
    ratePerSqft,
    floorMultiplier,
    total,
    materialCost,
    labourCost,
    otherCost,
    lines,
    otherMaterialsCost: Math.max(0, materialCost - listed),
  };
  if (input.budget !== undefined && input.budget > 0) result.overBudgetBy = total - input.budget;
  return result;
}

export function estimateToCsv(e: Estimate): string {
  const rows: (string | number)[][] = [
    ["BuildWise AI - Construction Cost Estimate (approximate, not a contractor quotation)"],
    [],
    ["House type", `${e.input.bhk} BHK`],
    ["Location", e.input.city],
    ["Built-up area (sq ft)", e.input.area],
    ["Floors", e.input.floors],
    ["Construction quality", QUALITY_LABELS[e.input.quality]],
    ["Rate per sq ft (Rs)", e.ratePerSqft],
    [],
    ["Estimated total cost (Rs)", e.total],
    ["Material cost (Rs)", e.materialCost],
    ["Labour cost (Rs)", e.labourCost],
    ["Other costs - design, approvals, contingency (Rs)", e.otherCost],
    [],
    ["Material", "Quantity", "Unit", "Sample rate (Rs)", "Approx. cost (Rs)"],
    ...e.lines.map((l) => [l.name, l.quantity, l.unit, l.unitPrice, l.cost]),
    ["Other materials and finishes", "", "", "", e.otherMaterialsCost],
  ];
  if (e.input.budget !== undefined) rows.splice(8, 0, ["Your budget (Rs)", e.input.budget]);
  return rows
    .map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(","))
    .join("\r\n");
}
