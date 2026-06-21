import { render } from '@testing-library/react';
import FileUploader, { hasError } from './index';

jest.mock('./FilesList', () => () => <div data-testid="files-list" />);

jest.mock('@namespace/common', () => ({
  lazyComponent: jest.fn()
}));

jest.mock('@namespace/themes', () => ({
  COLOR_SCHEME: jest.fn().mockReturnValue({
    SECONDARY: 'secondary',
    PRIMARY: 'primary'
  }),
  ELEMENT_NAMES: {
    ALERT_NOTIFICATION: 'AlertNotification'
  },
  useGetThemeIcons: jest.fn(),
  // eslint-disable-next-line no-unused-vars
  getPartnerComponent: jest.fn((Component, _componentName) => Component)
}));

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn().mockReturnValue({ t: jest.fn((value) => value) })
}));

// WHY FAVBETUA ???
describe('favbetua/PersonalOffice/ProfileDocuments/AdditionalDocumentsForm/FileUploader', () => {
  it('should render "FilesList" for existed filesList', () => {
    const filesList = [{}];
    const { getByTestId } = render(<FileUploader filesList={filesList} />);
    const result = getByTestId('files-list');

    expect(result).toBeInTheDocument();
  });

  it('should not render "FilesList" for existed documents', () => {
    const filesList = [];
    const { queryByTestId } = render(<FileUploader filesList={filesList} />);
    const result = queryByTestId('files-list');

    expect(result).not.toBeInTheDocument();
  });

  it('hasError', () => {
    const result = hasError([[true, false]]);
    expect(result).toBeTruthy();
  });
});
