export type ProductSpec = {
  key: string;
  label: string;
  value: string;
  unit?: string;
  /**
   * A spec is only published as a fact when this is true. Anything left
   * unconfirmed is omitted from the UI, structured data and technical drawings
   * until the owner supplies a verified figure.
   */
  confirmed: boolean;
};

export const product: {
  name: string;
  category: string;
  description: string;
  specs: ProductSpec[];
} = {
  name: "Olavic Dry Wall and Ceiling System",
  category: "Engineered ceiling and wall board",
  description:
    "A dry wall and ceiling system for suspended ceilings, partitions, wall linings and joinery. Supplied and installed by one team.",
  specs: [
    {
      key: "thickness",
      label: "Thickness",
      value: "12.5",
      unit: "mm",
      confirmed: false,
    },
    {
      key: "panelSize",
      label: "Panel size",
      value: "1200 × 2400",
      unit: "mm",
      confirmed: false,
    },
    {
      key: "core",
      label: "Core",
      value: "Moisture-resistant",
      confirmed: true,
    },
    {
      key: "curing",
      label: "Curing time",
      value: "0",
      unit: "hours",
      confirmed: true,
    },
  ],
};

export const pillars = [
  {
    title: "Strength",
    body: "High impact resistance and structural stability. Resists cracking, sagging and edge chipping under movement.",
  },
  {
    title: "Moisture",
    body: "Weatherproof for humid Nigerian conditions. Left out in the rain or washed down, it resists swelling, staining and mould growth.",
  },
  {
    title: "Fire",
    body: "A fire-retardant formulation that resists flame spread and helps control heat.",
  },
  {
    title: "Speed",
    body: "Dry installation with zero curing downtime. Cut, fix, joint and paint, on a metal frame that outlasts the timber used behind many POP ceilings.",
  },
];

export const confirmedSpecs = product.specs.filter((spec) => spec.confirmed);

export function specByKey(key: string) {
  return product.specs.find((spec) => spec.key === key);
}

export function formatSpec(spec?: ProductSpec) {
  if (!spec) return "";
  return spec.unit ? `${spec.value} ${spec.unit}` : spec.value;
}
