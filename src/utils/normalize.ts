/** NFKC normalize, lowercase, trim */
export function normalize(text: string): string {
  return text.normalize("NFKC").toLowerCase().trim();
}
