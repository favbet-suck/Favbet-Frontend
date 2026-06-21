import {
  CUSTOM_AMOUNT_OPTION,
  CUSTOM_SESSION_DURATION
} from '../../../../constants';
import { getDynamicValues } from './index';

describe('libs/responsible-gambling/src/components/SetLimitForm/utils/getDynamicValues', () => {
  const baseProps = {
    isEdit: false,
    depositLimit: { defaultValue: 100 },
    durationLimit: { defaultValue: 60 },
    gameActivityLimit: { amount: 3600, period: 'day' },
    maxDepositLimit: { amount: 200, period: 'day' },
    options: {
      period: [],
      limit: [],
      duration: []
    },
    isSavedLimitsPeriodChanged: false
  };

  it('returns defaults when activity limits are missing', () => {
    const result = getDynamicValues({
      ...baseProps,
      gameActivityLimit: undefined as never
    });

    expect(result).toEqual({
      limit: 100,
      duration: 60,
      amount: undefined,
      durationAmount: undefined
    });
  });

  it('returns defaults when period changed and not in edit mode', () => {
    const result = getDynamicValues({
      ...baseProps,
      isSavedLimitsPeriodChanged: true,
      isEdit: false
    });

    expect(result).toEqual({
      limit: 100,
      duration: 60,
      amount: undefined,
      durationAmount: undefined
    });
  });

  it('uses preset values when amounts exist in options', () => {
    const result = getDynamicValues({
      ...baseProps,
      options: {
        period: [],
        limit: [{ title: '200', value: 200 }],
        duration: [{ title: '1h', value: 3600 }]
      }
    });

    expect(result).toEqual({
      period: 'day',
      limit: 200,
      amount: undefined,
      duration: 3600,
      durationAmount: undefined
    });
  });

  it('uses custom values when amounts are not in options', () => {
    const result = getDynamicValues({
      ...baseProps,
      gameActivityLimit: { amount: '7200', period: 'week' },
      options: {
        period: [],
        limit: [{ title: '100', value: 100 }],
        duration: [{ title: '1h', value: 3600 }]
      }
    });

    expect(result).toEqual({
      period: 'week',
      limit: CUSTOM_AMOUNT_OPTION,
      amount: 200,
      duration: CUSTOM_SESSION_DURATION,
      durationAmount: 2
    });
  });
});
