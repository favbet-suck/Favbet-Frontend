import { getFormByService } from './index';

jest.mock('../../PaymentForms', () => ({
  servicesFormsMap: {
    EPAY: jest.fn(),
    AIR_CASH: jest.fn(),
    ABON: jest.fn(),
    CORVUS_PAY: jest.fn(),
    BANK_CARD: jest.fn(),
    SKRILL: jest.fn()
  }
}));

const { servicesFormsMap } = jest.requireMock('../../PaymentForms');

describe('getFormByService', () => {
  it('should return null when serviceKey is null', () => {
    const result = getFormByService(null);

    expect(result).toBeNull();
  });

  it('should return null when serviceKey is undefined', () => {
    const result = getFormByService(undefined as unknown as string);

    expect(result).toBeNull();
  });

  it('should return form when serviceKey exists in map', () => {
    const result = getFormByService('EPAY');

    expect(result).toEqual(servicesFormsMap.EPAY);
  });

  it('should return form for AIR_CASH', () => {
    const result = getFormByService('AIR_CASH');

    expect(result).toEqual(servicesFormsMap.AIR_CASH);
  });

  it('should return form for ABON', () => {
    const result = getFormByService('ABON');

    expect(result).toEqual(servicesFormsMap.ABON);
  });

  it('should return form for CORVUS_PAY', () => {
    const result = getFormByService('CORVUS_PAY');

    expect(result).toEqual(servicesFormsMap.CORVUS_PAY);
  });

  it('should return form for BANK_CARD', () => {
    const result = getFormByService('BANK_CARD');

    expect(result).toEqual(servicesFormsMap.BANK_CARD);
  });

  it('should return form for SKRILL', () => {
    const result = getFormByService('SKRILL');

    expect(result).toEqual(servicesFormsMap.SKRILL);
  });

  it('should return null when serviceKey does not exist in map', () => {
    const result = getFormByService('NON_EXISTENT_SERVICE');

    expect(result).toBeNull();
  });

  it('should return null when serviceKey is empty string', () => {
    const result = getFormByService('');

    expect(result).toBeNull();
  });
});
