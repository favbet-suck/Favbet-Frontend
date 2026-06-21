import { usePanKeeper } from '@namespace/pankeeper';

export type PankeeperInstance = ReturnType<typeof usePanKeeper> & {
  isCardListEmpty: boolean;
};
