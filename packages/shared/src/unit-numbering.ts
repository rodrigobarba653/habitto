/** How unit numbers are derived (combinable with an optional letter prefix). */
export type NumberSchemeId = "sequential" | "floor_unit" | "floor_zero_unit";

export type NumberScheme = {
  id: NumberSchemeId;
  label: string;
  example: string;
  exampleWithLetter: string;
};

export const numberSchemes: NumberScheme[] = [
  {
    id: "sequential",
    label: "Secuencial",
    example: "1, 2, 3, 4…",
    exampleWithLetter: "A1, A2, A3, A4…",
  },
  {
    id: "floor_unit",
    label: "Piso + depto",
    example: "11, 12 · 21, 22…",
    exampleWithLetter: "A11, A12 · A21, A22…",
  },
  {
    id: "floor_zero_unit",
    label: "Piso + 0 + depto",
    example: "101, 102 · 201, 202…",
    exampleWithLetter: "A101, A102 · A201, A202…",
  },
];

/** @deprecated Prefer numberSchemes + useLetterPrefix. Kept for older drafts. */
export type NumberingPatternId = NumberSchemeId | "letter_prefix";

export type NumberingPattern = {
  id: NumberingPatternId;
  label: string;
  example: string;
};

export const numberingPatterns: NumberingPattern[] = [
  ...numberSchemes.map((scheme) => ({
    id: scheme.id as NumberingPatternId,
    label: scheme.label,
    example: scheme.example,
  })),
  {
    id: "letter_prefix",
    label: "Letra del edificio + número",
    example: "A101, A102 · A201…",
  },
];

export type BuildingUnitsInput = {
  floors: number;
  /** Default units per floor when a floor is not in irregularFloors. */
  defaultUnitsPerFloor: number;
  /** Override unit count for specific floors (1-indexed). */
  irregularFloors?: Record<number, number>;
  /** Number scheme without letter. Prefer this over `pattern`. */
  numberScheme?: NumberSchemeId;
  /** When true, prepend buildingLetter to each unit label. */
  useLetterPrefix?: boolean;
  /** @deprecated Use numberScheme + useLetterPrefix. */
  pattern?: NumberingPatternId;
  buildingLetter?: string;
};

export type GeneratedUnit = {
  floor: number;
  indexOnFloor: number;
  label: string;
};

function unitsOnFloor(
  floor: number,
  defaultUnitsPerFloor: number,
  irregularFloors?: Record<number, number>,
) {
  return irregularFloors?.[floor] ?? defaultUnitsPerFloor;
}

function resolveScheme(input: BuildingUnitsInput): {
  scheme: NumberSchemeId;
  useLetter: boolean;
} {
  if (input.numberScheme) {
    return {
      scheme: input.numberScheme,
      useLetter: Boolean(input.useLetterPrefix),
    };
  }
  if (input.pattern === "letter_prefix") {
    return { scheme: "floor_zero_unit", useLetter: true };
  }
  if (input.pattern === "sequential" || input.pattern === "floor_unit" || input.pattern === "floor_zero_unit") {
    return { scheme: input.pattern, useLetter: Boolean(input.useLetterPrefix) };
  }
  return { scheme: "floor_zero_unit", useLetter: Boolean(input.useLetterPrefix) };
}

function formatNumberPart(
  scheme: NumberSchemeId,
  floor: number,
  indexOnFloor: number,
  sequentialNumber: number,
) {
  switch (scheme) {
    case "sequential":
      return String(sequentialNumber);
    case "floor_unit":
      return `${floor}${indexOnFloor}`;
    case "floor_zero_unit":
      return `${floor}${String(indexOnFloor).padStart(2, "0")}`;
  }
}

/** Generates department labels from floors + combinable scheme/letter. */
export function generateUnits(input: BuildingUnitsInput): GeneratedUnit[] {
  const floors = Math.max(1, Math.floor(input.floors));
  const defaultUnits = Math.max(1, Math.floor(input.defaultUnitsPerFloor));
  const { scheme, useLetter } = resolveScheme(input);
  const letter = (input.buildingLetter || "A").trim().toUpperCase().slice(0, 1) || "A";
  const units: GeneratedUnit[] = [];
  let sequential = 1;

  for (let floor = 1; floor <= floors; floor += 1) {
    const count = Math.max(1, unitsOnFloor(floor, defaultUnits, input.irregularFloors));
    for (let indexOnFloor = 1; indexOnFloor <= count; indexOnFloor += 1) {
      const numberPart = formatNumberPart(scheme, floor, indexOnFloor, sequential);
      units.push({
        floor,
        indexOnFloor,
        label: useLetter ? `${letter}${numberPart}` : numberPart,
      });
      sequential += 1;
    }
  }

  return units;
}

export function previewNumberingExample(
  scheme: NumberSchemeId,
  useLetterPrefix: boolean,
  buildingLetter = "A",
) {
  const letter = buildingLetter.trim().toUpperCase().slice(0, 1) || "A";
  const base = numberSchemes.find((item) => item.id === scheme);
  if (!base) return "";
  return useLetterPrefix ? base.exampleWithLetter.replaceAll("A", letter) : base.example;
}
