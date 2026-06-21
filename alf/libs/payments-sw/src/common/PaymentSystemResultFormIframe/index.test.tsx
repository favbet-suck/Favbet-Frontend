import { render } from '@testing-library/react';
import { Iframe } from '@alf/uikit';
import { PaymentSystemResultForm } from '../PaymentSystemResultForm';
import { PaymentSystemResultFormIframe } from './index';

jest.mock('../PaymentSystemResultForm', () => ({
  PaymentSystemResultForm: jest.fn(() => <div />)
}));

jest.mock('@alf/uikit', () => ({
  Iframe: jest.fn(() => <iframe title="test" />)
}));

describe('PaymentSystemResultFormIframe Component', () => {
  const mockFormData = { testField: 'testValue' };
  const mockAction = 'https://test-action.com';

  it('renders PaymentSystemResultForm with correct props', () => {
    render(
      <PaymentSystemResultFormIframe
        formData={mockFormData}
        action={mockAction}
      />
    );

    expect(PaymentSystemResultForm).toHaveBeenCalledWith(
      expect.objectContaining({
        formData: mockFormData,
        action: mockAction,
        target: 'depositIframe'
      }),
      undefined
    );
  });

  it('renders Iframe with correct props', () => {
    render(
      <PaymentSystemResultFormIframe
        formData={mockFormData}
        action={mockAction}
      />
    );

    expect(Iframe).toHaveBeenCalledWith(
      expect.objectContaining({
        src: '',
        name: 'depositIframe'
      }),
      undefined
    );
  });
});
