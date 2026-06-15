/** Concatène des classes conditionnelles (alternative légère à clsx). */
export function cn(
  ...classes: Array<string | false | null | undefined>
): string {
  return classes.filter(Boolean).join(" ");
}
