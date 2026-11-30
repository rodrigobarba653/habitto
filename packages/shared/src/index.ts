import { z } from "zod";

export {
  generateUnits,
  numberSchemes,
  numberingPatterns,
  previewNumberingExample,
  type BuildingUnitsInput,
  type GeneratedUnit,
  type NumberScheme,
  type NumberSchemeId,
  type NumberingPattern,
  type NumberingPatternId,
} from "./unit-numbering";

/** Role a person holds inside one building. A user may have a different role in each building. */
export const buildingRoleSchema = z.enum([
  "administrator",
  "council_member",
  "resident",
]);

export type BuildingRole = z.infer<typeof buildingRoleSchema>;

/** Invitation / request role during onboarding (resident comes later). */
export const onboardingRoleSchema = z.enum(["administrator", "council_member"]);

export type OnboardingRole = z.infer<typeof onboardingRoleSchema>;

export const habitto = {
  name: "Habitto",
} as const;
