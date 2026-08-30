export function cn(...inputs: (string | false | null | undefined)[]): string {
  return inputs.filter((v): v is string => typeof v === "string" && v.length > 0).join(" ");
}