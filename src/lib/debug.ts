export function debugLog(message: string, data: unknown) {
  console.log(`[Debug] ${message}:`, JSON.stringify(data, null, 2));
}