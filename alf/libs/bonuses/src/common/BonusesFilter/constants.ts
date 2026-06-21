export const NEW_STATUS = 'new';
export const IN_PROGRESS_STATUS = 'in_progress';
export const OFFER_STATUS = 'offer';
export const AVAILABLE_STATUS = 'available';
export const CANCELED_STATUS = 'cancelled';
export const EXPIRED_STATUS = 'expired';
export const COMPLETED_STATUS = 'completed';
export const FUNDS_BONUS = 'funds';
export const FREE_SPIN_BONUS = 'free_spins';
export const BET_INSURANCE_BONUS = 'bet_insurances';

export const ALL_LIST_STATUSES = [
  NEW_STATUS,
  IN_PROGRESS_STATUS,
  OFFER_STATUS,
  AVAILABLE_STATUS
];

export const ALL_HISTORY_STATUSES = [
  EXPIRED_STATUS,
  COMPLETED_STATUS,
  CANCELED_STATUS
];

export const BONUSES_LIST_STATUSES_OPTIONS = [
  {
    value: 'all',
    label: 'web.personaloffice.bonuses.filter.all.status'
  },
  {
    value: NEW_STATUS,
    label: 'web.personaloffice.bonuses.filter.new'
  },
  {
    value: OFFER_STATUS,
    label: 'web.personaloffice.bonuses.filter.proposed'
  },
  {
    value: IN_PROGRESS_STATUS,
    label: 'web.personaloffice.bonuses.filter.inprogress'
  },
  {
    value: AVAILABLE_STATUS,
    label: 'web.personaloffice.bonuses.filter.available'
  }
];

export const BONUSES_HISTORY_STATUSES_OPTIONS = [
  {
    value: 'all',
    label: 'web.personaloffice.bonuses.filter.all.status'
  },
  {
    value: CANCELED_STATUS,
    label: 'web.personaloffice.bonuses.filter.canceled'
  },
  {
    value: EXPIRED_STATUS,
    label: 'web.personaloffice.bonuses.filter.expired'
  },
  {
    value: COMPLETED_STATUS,
    label: 'web.personaloffice.bonuses.filter.completed'
  }
];

export const BONUSES_LIST_TYPES_DEFAULT_OPTIONS = [
  {
    value: 'all',
    label: 'web.personaloffice.bonuses.filter.all.type'
  },
  {
    value: FUNDS_BONUS,
    label: 'web.personaloffice.bonuses.filter.funds'
  },
  {
    value: FREE_SPIN_BONUS,
    label: 'web.personaloffice.bonuses.filter.freespins'
  },
  {
    value: BET_INSURANCE_BONUS,
    label: 'web.personaloffice.bonuses.filter.betinsurances'
  }
];
