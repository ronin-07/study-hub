export function matchesStudySearch(query: string, fields: (string | null | undefined)[]): boolean {
  const search = query.trim().toLowerCase();
  return !search || fields.some(field => field?.toLowerCase().includes(search));
}
