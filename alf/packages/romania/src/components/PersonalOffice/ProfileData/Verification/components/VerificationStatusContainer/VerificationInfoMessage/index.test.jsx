import { render, screen } from '@testing-library/react';
import { VerificationInfoMessage } from '.';

jest.mock('@namespace/i18n', () => ({
  useI18n: () => ({
    t: (key, args) => `${key} ${args?.join(', ') ?? ''}`,
    f: {
      getFormats: () => ({ dd_MM_yyyy: 'dd-MM-yyyy' }),
      getDateTime: ({ date }) => ({
        toFormat: () => date
      })
    }
  })
}));

jest.mock('@namespace/user', () => ({
  isRepeatedVerificationRequired: jest.fn()
}));

describe('VerificationInfoMessage', () => {
  const mockedIsRepeatedVerificationRequired =
    require('@namespace/user').isRepeatedVerificationRequired;

  const defaultProps = {
    statuses: {
      isNotVerified: false,
      isPassportInVerification: false
    },
    email: 'test@example.com',
    reverificationDueDate: '2025-12-31'
  };

  it('should render nothing if no conditions are met', () => {
    mockedIsRepeatedVerificationRequired.mockReturnValue(false);

    const { container } = render(<VerificationInfoMessage {...defaultProps} />);
    expect(container).toBeEmptyDOMElement();
  });

  it('should render verification info when isNotVerified is true', () => {
    mockedIsRepeatedVerificationRequired.mockReturnValue(false);

    render(
      <VerificationInfoMessage
        {...defaultProps}
        statuses={{ isNotVerified: true, isPassportInVerification: false }}
      />
    );

    const result = screen.getByText(
      'web.personaloffice.documents.verification.info'
    );

    expect(result).toBeInTheDocument();
  });

  it('should render repeated verification message when applicable', () => {
    mockedIsRepeatedVerificationRequired.mockReturnValue(true);

    render(
      <VerificationInfoMessage
        {...defaultProps}
        statuses={{ isNotVerified: false, isPassportInVerification: false }}
      />
    );

    const result = screen.getByText(
      `web.personaloffice.documents.info.repeated ${defaultProps.reverificationDueDate}`
    );

    expect(result).toBeInTheDocument();
  });

  it('should render passport in verification block', () => {
    mockedIsRepeatedVerificationRequired.mockReturnValue(false);

    render(
      <VerificationInfoMessage
        {...defaultProps}
        statuses={{ isNotVerified: false, isPassportInVerification: true }}
      />
    );

    const result = screen.getByText(
      `web.profiledocuments.information.pending_1 ${defaultProps.email}`
    );

    expect(result).toBeInTheDocument();

    expect(
      screen.getByText('web.profiledocuments.information.pending_2')
    ).toBeInTheDocument();
  });
});
