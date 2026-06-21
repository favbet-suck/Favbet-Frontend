import '@testing-library/jest-dom';

import { fireEvent, render } from '@testing-library/react';
import { useConfig, useGeneralRoutes } from '@namespace/cms';
import { useHistory } from '@namespace/router';
import { VerificationSuccessUpload } from './index';

jest.mock('@namespace/cms', () => ({
  useConfig: jest.fn(),
  useGeneralRoutes: jest.fn()
}));

jest.mock('@namespace/router', () => ({
  useHistory: jest.fn()
}));

jest.mock('@alf/uikit', () => ({
  AText: 'p',
  Box: 'div',
  Button: 'button',
  InfoMessage: 'div',
  Link: 'a'
}));

describe('VerificationSuccessUpload', () => {
  const mockPush = jest.fn();
  const wallets = '/wallets';

  beforeEach(() => {
    useConfig.mockReturnValue({ config: { okLink: '/wallets' } });
    useGeneralRoutes.mockReturnValue({
      profileDocuments: '/documents',
      wallets
    });
    useHistory.mockReturnValue({ push: mockPush });
  });

  it('should render correct layout', () => {
    const { container } = render(<VerificationSuccessUpload id="123" />);

    expect(container).toMatchSnapshot();
  });

  it('should navigate to okLink when the button is clicked', () => {
    const { getByText } = render(<VerificationSuccessUpload id="123" />);

    fireEvent.click(getByText('verificationWizard.step.success.okButton'));

    expect(mockPush).toHaveBeenCalledWith(wallets);
  });
});
