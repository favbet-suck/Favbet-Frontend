import { render } from '@testing-library/react';
import AdditionalDocumentsForm from './index';

jest.mock('./UploadFiles', () => () => <div data-testid="upload-files" />);
jest.mock('./RequiredDocuments', () => () => (
  <div data-testid="required-documents" />
));

jest.mock('@namespace/common', () => ({
  lazyComponent: jest.fn()
}));

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn().mockReturnValue({ t: jest.fn((value) => value) })
}));

describe('favbetua/PersonalOffice/ProfileDocuments/ProfileDocumentsFormWrapper/ProfileDocumentsForm/AdditionalDocumentsForm', () => {
  it('should render "RequiredDocuments" for existed documents', () => {
    const { getByTestId } = render(
      <AdditionalDocumentsForm documents={[{}]} />
    );
    const result = getByTestId('required-documents');

    expect(result).toBeInTheDocument();
  });
});
