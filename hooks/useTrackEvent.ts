export function useTrackEvent() {
  return (eventName: string, payload: any = {}) => {
    console.log("[TRACK]", eventName, payload);
  };
}
