// Saved properties now live on the server (see hooks/useSaveIds.ts).
// This file is kept only so older imports keep compiling.
export const savedStore = {
  getIds(): Set<string> {
    return new Set();
  },
  toggle(): void {},
  subscribe(): () => void {
    return () => {};
  },
};
