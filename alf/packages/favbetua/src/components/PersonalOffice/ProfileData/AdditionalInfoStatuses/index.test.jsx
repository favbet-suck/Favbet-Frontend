import { render } from '@testing-library/react';
import { AdditionalInfoStatuses } from './index';

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn(() => ({
    t: jest.fn((v) => v)
  }))
}));

jest.mock('@alf/uikit', () => ({
  AText: ({ children }) => <div data-testid="status-text">{children}</div>
}));

jest.mock('@namespace/account/src/constants', () => ({
  DOCUMENT_STATUSES: {
    ADDITIONAL_INFORMATION: 'ADDITIONAL_INFORMATION'
  }
}));

describe('AdditionalInfoStatuses', () => {
  it('renders status text using default prefix', () => {
    const { getByText, queryByText } = render(
      <AdditionalInfoStatuses
        status="VERIFIED"
        statuses={{
          isAdditionalInfoRequested: false
        }}
      />
    );

    expect(getByText('profileDocuments.status.verified')).toBeInTheDocument();
    expect(
      queryByText('profileDocuments.status.additional_information')
    ).toBeNull();
  });

  it('renders additional information label when additional info requested', () => {
    const { getByText } = render(
      <AdditionalInfoStatuses
        status="VERIFIED"
        statuses={{
          isAdditionalInfoRequested: true
        }}
      />
    );

    expect(getByText('profileDocuments.status.verified')).toBeInTheDocument();
    expect(
      getByText('profileDocuments.status.additional_information')
    ).toBeInTheDocument();
  });

  it('does not render additional information label when not requested', () => {
    const { queryByText, getByText } = render(
      <AdditionalInfoStatuses
        status="PENDING"
        statuses={{
          isAdditionalInfoRequested: false
        }}
      />
    );

    expect(getByText('profileDocuments.status.pending')).toBeInTheDocument();
    expect(
      queryByText('profileDocuments.status.additional_information')
    ).toBeNull();
  });

  it('uses custom valueKeyPrefix when provided', () => {
    const { getByText } = render(
      <AdditionalInfoStatuses
        status="PENDING"
        statuses={{
          isAdditionalInfoRequested: false
        }}
        valueKeyPrefix="custom."
      />
    );

    expect(getByText('custom.pending')).toBeInTheDocument();
  });

  it('handles null status gracefully', () => {
    const { getByText } = render(
      <AdditionalInfoStatuses
        status={null}
        statuses={{
          isAdditionalInfoRequested: false
        }}
      />
    );

    expect(getByText('profileDocuments.status.')).toBeInTheDocument();
  });

  it('does not render first status additional information label when both requested and required', () => {
    const { getAllByTestId } = render(
      <AdditionalInfoStatuses
        status="ADDITIONAL_INFORMATION"
        statuses={{
          isAdditionalInfoRequested: true,
          isAdditionalInformationRequired: true
        }}
      />
    );

    expect(getAllByTestId('status-text')).toHaveLength(1);
  });
});
