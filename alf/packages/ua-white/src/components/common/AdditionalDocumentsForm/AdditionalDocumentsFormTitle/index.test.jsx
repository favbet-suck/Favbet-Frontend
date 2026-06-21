import { render } from '@testing-library/react';
import AdditionalDocumentsFormTitle from './index';

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn(() => ({
    t: jest.fn((v) => v)
  }))
}));

jest.mock('@alf/uikit', () => ({
  AText: ({ children }) => <div data-testid={children} />
}));

describe('packages/favbetua/src/components/common/AdditionalDocumentsForm/AdditionalDocumentsFormTitle', () => {
  it('should render manual no-email message when isManualType and no email', () => {
    const { getByTestId } = render(
      <AdditionalDocumentsFormTitle
        isManualType={true}
        additionalInfoRequestedNoEmail={true}
      />
    );
    const result = getByTestId(
      'web.personaloffice.additionaldocs.info.manual.noemail'
    );

    expect(result).toBeInTheDocument();
  });

  it('should render manual message when isManualType and email provided', () => {
    const { getByTestId } = render(
      <AdditionalDocumentsFormTitle
        isManualType={true}
        email="user@example.com"
      />
    );
    const result = getByTestId('web.personaloffice.additionaldocs.info.manual');

    expect(result).toBeInTheDocument();
  });

  it('should render default "titleOther" when not manual', () => {
    const { getByTestId } = render(<AdditionalDocumentsFormTitle />);
    const result = getByTestId(
      'personalOffice.documents.additionalInformation.titleOther'
    );

    expect(result).toBeInTheDocument();
  });
});
