import { render } from '@testing-library/react';
import FileUploader from './index';

jest.mock('./FilesList', () => () => <div data-testid="files-list" />);

jest.mock('@namespace/icons2', () => ({
  Icon: ({ children, ...props }) => <div {...props}>{children}</div>
}));

describe('libs/account/AdditionalDocumentsForm/FileUploader', () => {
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
});
