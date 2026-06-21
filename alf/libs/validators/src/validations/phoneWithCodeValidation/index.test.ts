import { identity } from 'lodash-es';
import { checkPhone } from '../../api';
import phoneWithCodeValidation from './index';

jest.mock('../../api', () => ({
  checkPhone: jest.fn(() => Promise.resolve(true))
}));

type PhoneData = {
  number?: string;
  code?: string;
};

const checkPhoneMock = checkPhone as jest.Mock;

describe('@alf/util-validators/validators/phoneWithCodeValidation', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should call checkPhone', async () => {
    const { validate } = phoneWithCodeValidation(identity, {});

    const data: PhoneData = { number: '12345', code: '38' };

    await validate(data);

    expect(checkPhoneMock).toHaveBeenCalledTimes(1);
  });

  it('should not call checkPhone', async () => {
    const { validate } = phoneWithCodeValidation(identity, {});
    const data: PhoneData = {};

    await validate(data);

    expect(checkPhoneMock).not.toHaveBeenCalled();
  });

  it('no code passed', async () => {
    const { validate } = phoneWithCodeValidation(identity, {});
    const data: PhoneData = { number: '84443333333', code: '' };

    const result = await validate(data);
    const expected = 'checkphone.error.1501';

    expect(result).toEqual(expected);
  });

  it('no number passed', async () => {
    const { validate } = phoneWithCodeValidation(identity, {});
    const data: PhoneData = { number: '', code: '' };

    const result = await validate(data);
    const expected = 'checkphone.error.1501';

    expect(result).toEqual(expected);
  });

  it('should call "checkPhone" with correct params for not passed "mapper"', async () => {
    const { validate } = phoneWithCodeValidation(identity, {});
    const data: PhoneData = { code: '380', number: '123456789' };

    await validate(data);

    const expected = '380123456789';

    expect(checkPhoneMock).toHaveBeenNthCalledWith(1, expected);
  });

  it('should call "checkPhone" with correct params for passed "mapper"', async () => {
    const mapper = (v: { code: string; number: string }) => ({
      ...v,
      number: v.number.replace(v.code, '')
    });

    const { validate } = phoneWithCodeValidation(mapper, {});

    const data: PhoneData = { code: '380', number: '380123456789' };
    const expected = '380123456789';

    await validate(data);

    expect(checkPhoneMock).toHaveBeenNthCalledWith(1, expected);
  });
});
