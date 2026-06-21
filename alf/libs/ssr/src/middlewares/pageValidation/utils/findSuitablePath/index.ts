import type { ValidPagesForHydration } from '@namespace/cms/src/storeSettings';

export const findSuitablePath = ({
  pathParts,
  validPagesForHydration
}: {
  pathParts: string[];
  validPagesForHydration: ValidPagesForHydration;
}): string | undefined =>
  [...pathParts]
    .reverse()
    .find((pathPart) => validPagesForHydration.includes(pathPart));
