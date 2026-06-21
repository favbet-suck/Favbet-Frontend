import { USER_STATUSES_REMAP } from '../../constants';

export const normalizeAccountStatuses = (accountStatus = []) =>
  accountStatus.reduce(
    (memo, { alias, value }) =>
      USER_STATUSES_REMAP[alias]
        ? {
            ...memo,
            [USER_STATUSES_REMAP[alias]]: value
          }
        : memo,
    {}
  );
