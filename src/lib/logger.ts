/** One place for error reporting. Search the console for the name in brackets. */
export function logError(scope: string, error: unknown) {
  console.error(`[${scope}]`, error);
}
