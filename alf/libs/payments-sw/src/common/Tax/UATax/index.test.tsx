import React from 'react';
import { useFormContext } from 'react-hook-form';
import { jest } from '@jest/globals';
import { render } from '@testing-library/react';
import { useTaxApi } from '../../../hooks';
import { useGetPaymentService } from '../../../store';
import { UATax } from './index';

jest.mock('react-hook-form', () => ({
  useFormContext: jest.fn()
}));

jest.mock('../../../hooks', () => ({
  useTaxApi: jest.fn()
}));

jest.mock('../../../store', () => ({
  useGetPaymentService: jest.fn(),
  STORE_PROPS: {
    ACTIVE_PAYMENT_TYPE: 'activePaymentType'
  },
  usePaymentsStore: jest.fn()
}));

describe('UATax Component', () => {
  const mockLoadTaxes = jest.fn();
  const mockGetPaymentService = {
    currency: 'USD',
    limits: { min: 100, max: 1000 }
  };
  const mockGetFormContext = {
    getValues: jest.fn().mockReturnValue({ amount: 200 })
  };

  beforeEach(() => {
    (useFormContext as jest.Mock).mockReturnValue(mockGetFormContext);
    (useTaxApi as jest.Mock).mockReturnValue({ loadTaxes: mockLoadTaxes });
    (useGetPaymentService as jest.Mock).mockReturnValue(mockGetPaymentService);
  });

  it('should render correctly with initial values', () => {
    const { container } = render(<UATax />);

    expect(container).toMatchSnapshot();
  });
});
