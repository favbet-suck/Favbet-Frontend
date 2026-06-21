import { fireEvent, render } from '@testing-library/react';
import { useGeneralRoutes } from '@namespace/cms';
import { useHistory } from '@namespace/router';
import VerificationFailure from './index';

jest.mock('@namespace/router', () => ({
  useHistory: jest.fn()
}));

jest.mock('@namespace/account', () => ({
  PersonalOfficeWrapper: jest.fn(({ children }) => <div>{children}</div>)
}));

jest.mock('@namespace/icons2', () => ({
  Image: jest.fn(({ children }) => <div>{children}</div>)
}));

jest.mock('@alf/uikit', () => ({
  AText: jest.fn(({ children }) => <div>{children}</div>),
  Box: jest.fn(({ children }) => <div>{children}</div>),
  Button: jest.fn(({ children, onClick }) => (
    <button onClick={onClick}>{children}</button>
  )),
  InfoMessage: jest.fn(({ children }) => <div>{children}</div>)
}));

jest.mock('@namespace/cms', () => ({
  useGeneralRoutes: jest.fn()
}));

describe('VerificationFailure', () => {
  const mockPush = jest.fn();
  const mockProfileDocuments = '/personal-office/profile/documents';

  beforeEach(() => {
    useHistory.mockReturnValue({ push: mockPush });
    useGeneralRoutes.mockReturnValue({
      profileDocuments: '/personal-office/profile/documents'
    });
  });

  it('should render info message', () => {
    const { getByText } = render(<VerificationFailure />);

    const infoMessage = getByText(
      'personaloffice.documents.additionalInformation.error.info'
    );

    expect(infoMessage).toBeInTheDocument();
  });

  it('should navigate to profile documents page when try again button is clicked', () => {
    const { getByText } = render(<VerificationFailure />);

    const tryAgainButton = getByText(
      'personaloffice.documents.additionalInformation.error.tryagain'
    );
    fireEvent.click(tryAgainButton);

    expect(mockPush).toHaveBeenCalledWith(mockProfileDocuments);
  });
});
