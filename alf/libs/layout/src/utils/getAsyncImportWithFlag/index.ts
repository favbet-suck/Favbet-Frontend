/**
 * Returns an object indicating an async import with a flag.
 * These objects are needed the in PageRouterWrapper to prerequest
 * components and wrappers that are needed for the page.
 *
 * @param {() => Promise<T>} importFunction - A function that dynamically imports a module.
 * @param {string} exportKey - A key of an item that we want to get.
 * @returns {{ async: boolean, request: () => Promise<T> }} An object containing the async flag and the import function.
 */
export const getAsyncImportWithFlag = <T>(
  importFunction: () => Promise<Record<string, T>>,
  exportKey: string = 'default'
): {
  async: boolean;
  request: () => Promise<T>;
} => ({
  async: true,
  request: () => importFunction().then((module) => module[exportKey])
});
