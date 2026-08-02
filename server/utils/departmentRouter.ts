export type DepartmentType =
  | "Public Works"
  | "Sanitation"
  | "Water Department"
  | "Fire Department"
  | "Health Department"
  | "Electricity Department"
  | "General";

export const assignDepartment = (category: string): DepartmentType => {
  const normalized = category.toLowerCase();

  if (
    normalized.includes("road") ||
    normalized.includes("public works")
  )
    return "Public Works";

  if (
    normalized.includes("garbage") ||
    normalized.includes("sanitation")
  )
    return "Sanitation";

  if (
    normalized.includes("water") ||
    normalized.includes("water department")
  )
    return "Water Department";

  if (
    normalized.includes("public_safety") ||
    normalized.includes("fire")
  )
    return "Fire Department";

  if (
    normalized.includes("health") ||
    normalized.includes("medical") ||
    normalized.includes("hospital") ||
    normalized.includes("clinic") ||
    normalized.includes("health department")
  )
    return "Health Department";

  if (
    normalized.includes("electricity") ||
    normalized.includes("power")
  )
    return "Electricity Department";

  return "General";
};