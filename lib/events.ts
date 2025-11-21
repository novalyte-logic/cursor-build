export function emitEvent(eventName: string, payload: any = {}) {
  console.log("[EVENT]", eventName, payload);
}
