export {};

declare global {
  interface NumberConstructor {
    // Allows this method to work as a type guard against null|undefined
    isFinite(value: unknown): value is number;
    isInteger(value: unknown): value is number;
    isNaN(value: unknown): value is number; // this is also correct
    isSafeInteger(value: unknown): value is number;
  }
}
