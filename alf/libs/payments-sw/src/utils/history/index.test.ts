import { PAYMENT_TYPES } from '../../constants';
import { Option } from '../../types/common';
import { getFilterFieldsConfig } from './index';

describe('getFilterFieldsConfig', () => {
  it('applies partner specific amount options to amount field config', () => {
    const mockT = (v: string) => v;
    const mockUsedSidList: Option[] = [];
    const expected = [
      {
        value: '>=100',
        label: '>100'
      },
      {
        value: '>=1000',
        label: '>1000'
      },
      {
        value: '>=10000',
        label: '>10000'
      }
    ];
    const fieldsConfig = getFilterFieldsConfig({
      t: mockT,
      usedSidList: mockUsedSidList,
      type: PAYMENT_TYPES.DEPOSIT,
      fields: ['amount'],
      amountFilterOptions: expected
    });
    const { options: result } = fieldsConfig[0];
    expect(result).toEqual(expected);
  });
});
