// Cal v2 field answers can be plain values or objects with a value field.
export function respVal(
  responses: Record<string, unknown>,
  slug: string,
): string {
  const value = responses[slug];
  if (value == null) return "";
  if (typeof value === "object") {
    const response = value as Record<string, unknown>;
    return typeof response.value === "string" ? response.value : "";
  }
  return String(value);
}
