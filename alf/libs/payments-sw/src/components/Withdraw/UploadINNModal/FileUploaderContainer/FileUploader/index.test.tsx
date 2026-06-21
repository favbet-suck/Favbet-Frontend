import { fireEvent, render } from '@testing-library/react';
import { UploadFile } from './index';

describe('UploadFile Component', () => {
  const mockOnChange = jest.fn();
  const mockOnError = jest.fn();

  it('should render upload button when showUploadButton is true', () => {
    const { getByText } = render(
      <UploadFile
        name="test"
        filesList={[]}
        onChange={mockOnChange}
        onError={mockOnError}
        showUploadButton={true}
      />
    );

    expect(
      getByText('balance.withdraw.ptinVerificationWindow.button.selectFile')
    ).toBeInTheDocument();
  });

  it('should call onChange with file when a valid file is uploaded', () => {
    const { container } = render(
      <UploadFile
        name="test"
        filesList={[]}
        onChange={mockOnChange}
        onError={mockOnError}
        showUploadButton={true}
      />
    );

    const file = new File(['dummy content'], 'test.PNG', { type: 'image/png' });
    const input = container.querySelector<HTMLInputElement>(
      '[data-role="upload-btn"]'
    );

    if (!input) {
      throw new Error('Upload input not found');
    }

    fireEvent.change(input, { target: { files: [file] } });

    expect(mockOnChange).toHaveBeenCalledWith([file]);
  });

  it('should call onError when an invalid file format is uploaded', () => {
    const { container } = render(
      <UploadFile
        name="test"
        filesList={[]}
        onChange={mockOnChange}
        onError={mockOnError}
        showUploadButton={true}
      />
    );

    const file = new File(['dummy content'], 'test.TXT', {
      type: 'text/plain'
    });
    const input = container.querySelector<HTMLInputElement>(
      '[data-role="upload-btn"]'
    );

    if (!input) {
      throw new Error('Upload input not found');
    }

    fireEvent.change(input, { target: { files: [file] } });

    expect(mockOnError).toHaveBeenCalledWith(true);
  });

  it('should call onError when file exceeds size limit', () => {
    const { container } = render(
      <UploadFile
        name="test"
        filesList={[]}
        onChange={mockOnChange}
        onError={mockOnError}
        showUploadButton={true}
      />
    );

    const largeFile = new File(['x'.repeat(3000000)], 'large.PNG', {
      type: 'image/png'
    });
    const input = container.querySelector<HTMLInputElement>(
      '[data-role="upload-btn"]'
    );

    if (!input) {
      throw new Error('Upload input not found');
    }

    fireEvent.change(input, { target: { files: [largeFile] } });

    expect(mockOnError).toHaveBeenCalledWith(true);
  });
});
