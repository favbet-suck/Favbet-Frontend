import { useBetslipStore } from '../../store';
import { selectBasketFields } from './index';

describe('selectBasketFields', () => {
  it('should return empty object when no fields are specified', () => {
    const result = selectBasketFields()(useBetslipStore.getState());

    expect(result).toEqual({});
  });

  it('should return a single picked field', () => {
    useBetslipStore.setState({
      basket: { ...useBetslipStore.getState().basket, currency: 'USD' }
    });

    const result = selectBasketFields(['currency'])(useBetslipStore.getState());

    expect(result).toEqual({ currency: 'USD' });
  });

  it('should return multiple picked fields', () => {
    useBetslipStore.setState({
      basket: {
        ...useBetslipStore.getState().basket,
        type: 2,
        coef: 1.5,
        currency: 'EUR'
      }
    });

    const result = selectBasketFields(['type', 'coef', 'currency'])(
      useBetslipStore.getState()
    );

    expect(result).toStrictEqual({ type: 2, coef: 1.5, currency: 'EUR' });
  });

  it('should not include fields that were not requested', () => {
    useBetslipStore.setState({
      basket: { ...useBetslipStore.getState().basket, type: 1, currency: 'UAH' }
    });

    const result = selectBasketFields(['currency'])(useBetslipStore.getState());

    expect(result).not.toHaveProperty('type');
  });
});
