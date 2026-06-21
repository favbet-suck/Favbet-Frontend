import { render } from '@testing-library/react';
import UploadFilesSecondaryTitle from './index';

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn(() => ({
    t: jest.fn((v) => v)
  }))
}));

jest.mock('@alf/uikit', () => ({
  AText: ({ children }) => <div data-testid={children} />
}));

describe('packages/favbetua/src/components/common/AdditionalDocumentsForm/UploadFilesSecondaryTitle', () => {
  it('should render "too big" error', () => {
    const { getByTestId } = render(
      <UploadFilesSecondaryTitle hasSizeLimitError={true} />
    );
    const result = getByTestId(
      'personalOffice.documents.additionalInformation.error.tooBig'
    );

    expect(result).toBeInTheDocument();
  });

  it('should not render "too big size" error', () => {
    const { queryByTestId } = render(
      <UploadFilesSecondaryTitle hasSizeLimitError={false} />
    );
    const result = queryByTestId(
      'personalOffice.documents.additionalInformation.error.tooBig'
    );

    expect(result).not.toBeInTheDocument();
  });

  it('should render "too big size" error', () => {
    const { getByTestId } = render(
      <UploadFilesSecondaryTitle hasCountLimitError={true} />
    );
    const result = getByTestId(
      'web.personaloffice.documents.additionalInformation.error.15files'
    );

    expect(result).toBeInTheDocument();
  });

  it('should not render "too many files" error', () => {
    const { queryByTestId } = render(
      <UploadFilesSecondaryTitle hasCountLimitError={false} />
    );
    const result = queryByTestId(
      'web.personaloffice.documents.additionalInformation.error.15files'
    );

    expect(result).not.toBeInTheDocument();
  });

  it('should render "restriction" info', () => {
    const { getByTestId } = render(<UploadFilesSecondaryTitle />);
    const result = getByTestId(
      'personalOffice.documents.additionalInformation.restriction'
    );

    expect(result).toBeInTheDocument();
  });
});
