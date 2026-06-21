import { checkPhone } from '../../api';
import phoneWithIsoCodeValidation from './index';

jest.mock('../../api', () => ({
  checkPhone: jest.fn(() => Promise.resolve({}))
}));

describe('@alf/util-validators/validators/phoneWithIsoCodeValidation', () => {
  it('should call checkPhone', () => {
    const { validate } = phoneWithIsoCodeValidation();

    validate({ number: '380123456789' });

    expect(checkPhone).toHaveBeenCalledTimes(1);
  });

  it('should not call checkPhone', () => {
    const { validate } = phoneWithIsoCodeValidation();

    validate({});

    expect(checkPhone).toHaveBeenCalledTimes(0);
  });

  it('should call "checkPhone" with correct params for not passed "mapper"', () => {
    const { validate } = phoneWithIsoCodeValidation();
    const data = { number: '380123456789' };

    validate(data);

    const expected = '380123456789';

    expect(checkPhone).toHaveBeenNthCalledWith(1, expected);
  });

  it('should call "checkPhone" with correct params for passed "mapper"', async () => {
    const mapper = ({ number }: { number?: string }) => number ?? '';

    const { validate } = phoneWithIsoCodeValidation(mapper);

    const data = { number: '380123456789' };

    await validate(data);

    const expected = '380123456789';

    expect(checkPhone).toHaveBeenNthCalledWith(1, expected);
  });
});
