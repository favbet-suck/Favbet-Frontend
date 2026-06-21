import { fireEvent, render } from '@testing-library/react';
import { ProfileDocumentsForm } from './ProfileDocumentsForm';

jest.mock('@namespace/common', () => ({
  useReferenceStore: jest.fn(),
  useReferenceState: jest.fn()
}));

jest.mock('@namespace/user', () => ({}));

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn().mockReturnValue({
    t: jest.fn((value) => value),
    f: {
      getFormats: jest.fn(() => ({
        CLIENT_API: 'yyyy/MM/DD'
      })),
      getDateTime: jest.fn(() => ({
        toFormat: jest.fn(() => '31/12/2025')
      }))
    }
  })
}));

const mockSubmitData = {
  readingAgreement: true,
  photoAgreement: true
};

jest.mock('@namespace/forms', () => ({
  FormBuilder: ({ onSubmit, ...props }) => (
    <button
      data-testid="submit-button"
      onClick={() => onSubmit(mockSubmitData)}
      {...props}
    />
  ),
  FORM_COMPONENTS_TYPES: {},
  FORM_VALIDATION_TYPES: {},
  useFormMethods: jest.fn(() => ({
    watch: jest.fn()
  }))
}));

let mockFetchFormUrl;
jest.mock('@namespace/account', () => {
  mockFetchFormUrl = jest.fn();

  return {
    DocumentStatusBar: ({ children }) => <div>{children}</div>,
    ProfileDocumentsFormInfoMessage: ({ children }) => <div>{children}</div>,
    AccountStatusBar: () => null,
    useStatuses: jest.fn(() => ({})),
    useConfirmDocuments: jest.fn().mockReturnValue({
      isFetching: false,
      fetchFormUrl: mockFetchFormUrl
    }),
    useVerifyDocuments: jest.fn(() => ({ status: 'PENDING' })),
    DOCUMENT_STATUSES: {
      VERIFIED: 'VERIFIED',
      PENDING: 'PENDING'
    }
  };
});

jest.mock('./components', () => ({
  OrSeparator: ({ children }) => <div>{children}</div>,
  InOffice: ({ children }) => <div>{children}</div>,
  AccountStatusInfoText: ({ children }) => <div>{children}</div>,
  CheckboxLabel: ({ children }) => <div>{children}</div>
}));

jest.mock('../../../../../hooks/useConfirmDocumentsRedirect', () => ({
  useConfirmDocumentsRedirect: jest.fn().mockImplementation(() => ({
    urlSuccess:
      'http://favbet.hr/en/personal-office/profile/documents/?isRedirectedFromKycaid=true'
  }))
}));

const { useReferenceStore } = require('@namespace/common');

beforeEach(() => {
  useReferenceStore.mockReturnValue([
    {
      iso1Code: 'HR',
      gdpr: 0,
      countryName: 'ChCroatia',
      defaultCurrencies: null
    }
  ]);
});

jest.mock('@namespace/cms/src', () => ({
  useGeneralRoutes: () => ({
    kycaidVerification: '/kyc'
  }),
  useOtherSettings: () => ({
    kycaidRedirectMode: 'internal'
  })
}));

const mockNavigate = jest.fn();

jest.mock('@namespace/router', () => ({
  useNavigate: () => mockNavigate
}));

describe('ProfileDocumentsForm', () => {
  it('should call fetchFormUrl once click on submit button', () => {
    const props = {
      documentNumber: '1111',
      documentPlace: 'test place',
      documentPlaceDate: '31/03/2024',
      documentTypeId: '3',
      citizenship: null,
      disabled: true,
      verified: false,
      minDateOffset: {
        years: 90
      },
      maxDateOffset: {
        years: -100
      }
    };

    const { getByTestId } = render(<ProfileDocumentsForm {...props} />);

    const submitButton = getByTestId('submit-button');
    fireEvent.click(submitButton);

    expect(mockFetchFormUrl).toHaveBeenCalledTimes(1);
  });
});
