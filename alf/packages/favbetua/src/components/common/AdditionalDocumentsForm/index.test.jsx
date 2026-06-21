import { render } from '@testing-library/react';
import AdditionalDocumentsForm from './index';

jest.mock('./UploadFiles', () => () => <div data-testid="upload-files" />);
jest.mock('./RequiredDocuments', () => () => (
  <div data-testid="required-documents" />
));

jest.mock('@namespace/common', () => ({
  lazyComponent: jest.fn()
}));

describe('favbetua/PersonalOffice/ProfileDocuments/ProfileDocumentsFormWrapper/ProfileDocumentsForm/AdditionalDocumentsForm', () => {
  it('should render "RequiredDocuments" for existed documents', () => {
    const { getByTestId } = render(
      <AdditionalDocumentsForm documents={[{}]} />
    );
    const result = getByTestId('required-documents');

    expect(result).toBeInTheDocument();
  });

  it('should not render "RequiredDocuments" for existed documents', () => {
    const { queryByTestId } = render(
      <AdditionalDocumentsForm documents={[]} />
    );
    const result = queryByTestId('required-documents');

    expect(result).not.toBeInTheDocument();
  });

  it('should render "UploadFiles"', () => {
    const { getByTestId } = render(
      <AdditionalDocumentsForm documents={[{}]} />
    );
    const result = getByTestId('upload-files');

    expect(result).toBeInTheDocument();
  });

  it('should not render "UploadFiles" for existed documents', () => {
    const { queryByTestId } = render(
      <AdditionalDocumentsForm documents={[]} />
    );
    const result = queryByTestId('upload-files');

    expect(result).not.toBeInTheDocument();
  });
});
