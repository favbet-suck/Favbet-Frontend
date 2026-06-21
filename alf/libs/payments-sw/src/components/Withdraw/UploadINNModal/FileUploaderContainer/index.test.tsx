import { ReactNode } from 'react';
import { render } from '@testing-library/react';
import FileUploaderContainer from './index';

jest.mock('@namespace/user', () => ({}));

jest.mock('@namespace/forms', () => ({
  FormBuilder: jest
    .fn()
    .mockImplementation(({ children }: { children: ReactNode }) => (
      <div>{children}</div>
    )),
  SubmitButton: () => <button data-testid="submit-btn" />
}));

jest.mock('./FileUploader', () => ({
  UploadFile: () => <div data-testid="file-uploader" />
}));

describe('FileUploaderContainer', () => {
  it('renders without crashing', () => {
    const { getByText } = render(
      <FileUploaderContainer onSuccess={jest.fn()} onError={jest.fn()} />
    );

    expect(
      getByText('balance.withdraw.ptinVerificationWindow.hint')
    ).toBeInTheDocument();
  });

  it('should render FileUploader', () => {
    const onErrorMock = jest.fn();
    const { getByTestId } = render(
      <FileUploaderContainer onSuccess={jest.fn()} onError={onErrorMock} />
    );

    expect(getByTestId('file-uploader')).toBeInTheDocument();
  });

  it('should not render render SubmitButton if file was not selected', () => {
    const onErrorMock = jest.fn();
    const { queryByTestId } = render(
      <FileUploaderContainer onSuccess={jest.fn()} onError={onErrorMock} />
    );

    expect(queryByTestId('submit-btn')).not.toBeInTheDocument();
  });
});
