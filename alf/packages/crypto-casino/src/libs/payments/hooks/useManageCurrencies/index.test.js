import React from 'react';
import { useOtherSettings } from '@namespace/cms';
import { useGetCustomPaymentService } from '@namespace/payments-sw';
import { useManageCurrencies } from '.';

jest.mock('@namespace/cms');
jest.mock('@namespace/payments-sw');
jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useState: jest.fn()
}));

jest.mock('@namespace/i18n', () => ({
  i18nActions: {
    SET_INITIAL_LANG_TRANSLATIONS: jest.fn()
  }
}));

jest.mock('@namespace/games', () => ({
  bonusesActions: {
    FETCH_WAGER_BONUSES: jest.fn()
  }
}));

describe('useManageCurrencies', () => {
  const fiatListMock = [
    { currency: 'USD', symbol: '$', name: 'US Dollar' },
    { currency: 'EUR', symbol: '€', name: 'Euro' }
  ];

  const cryptoListMock = [{ currencyCode: 'BTC' }, { currencyCode: 'ETH' }];
  let setStateMock;

  beforeEach(() => {
    useOtherSettings.mockReturnValue({
      crypto: { fiatCurrencies: fiatListMock }
    });

    useGetCustomPaymentService.mockReturnValue({
      fiat: ['USD', 'EUR'],
      crypto: cryptoListMock,
      data: {
        BTC: { currencyCode: 'BTC' },
        ETH: { currencyCode: 'ETH' }
      }
    });

    setStateMock = jest.fn();
    React.useState.mockImplementation((initial) => [initial, setStateMock]);
  });

  xit('should initialize with fiatCurrencies, cryptoCurrencies, and searchTerm', () => {
    const renderData = {
      getHook: () => useManageCurrencies()
    };
    const { result } = global.renderHookWithProps(renderData);
    const expected = {
      fiatCurrencies: fiatListMock,
      cryptoCurrencies: cryptoListMock,
      searchTerm: ''
    };
    expect(result.current).toMatchObject(expected);
  });

  xit('should filter fiat currencies when isCrypto is not true and searchTerm is used', () => {
    React.useState.mockImplementationOnce(() => ['us', setStateMock]);
    const renderData = {
      getHook: () => useManageCurrencies()
    };
    const { result } = global.renderHookWithProps(renderData);
    const { fiatCurrencies } = result.current;

    const expectedFiat = [{ currency: 'USD', symbol: '$', name: 'US Dollar' }];
    expect(fiatCurrencies).toEqual(expectedFiat);
  });

  xit('should return all fiat currencies when isCrypto is not true and searchTerm is empty', () => {
    const renderData = {
      getHook: () => useManageCurrencies()
    };
    const { result } = global.renderHookWithProps(renderData);
    const { fiatCurrencies } = result.current;

    const expectedFiat = fiatListMock;
    expect(fiatCurrencies).toEqual(expectedFiat);
  });

  it('should filter crypto currencies when isCrypto is true and searchTerm is used', () => {
    React.useState.mockImplementationOnce(() => ['bt', setStateMock]);
    const renderData = {
      getHook: () => useManageCurrencies(true)
    };
    const { result } = global.renderHookWithProps(renderData);
    const { cryptoCurrencies } = result.current;

    const expectedCrypto = [{ currencyCode: 'BTC' }];
    expect(cryptoCurrencies).toEqual(expectedCrypto);
  });

  it('should return all crypto currencies when isCrypto is true and searchTerm is empty', () => {
    const renderData = {
      getHook: () => useManageCurrencies(true)
    };
    const { result } = global.renderHookWithProps(renderData);
    const { cryptoCurrencies } = result.current;

    const expectedCrypto = cryptoListMock;
    expect(cryptoCurrencies).toEqual(expectedCrypto);
  });
});
