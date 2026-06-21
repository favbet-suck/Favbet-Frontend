import { render } from '@testing-library/react';
import { TextCopy } from '@namespace/common';
import { TransactionIdColumn } from '.';

jest.mock('@namespace/common', () => ({
  TextCopy: jest.fn()
}));

describe('TransactionIdColumn', () => {
  it('passes correct values for textDisplay and textCopy', () => {
    const displayId = '12345';

    render(<TransactionIdColumn displayId={displayId} />);

    expect(TextCopy).toHaveBeenCalledWith(
      expect.objectContaining({
        textDisplay: displayId,
        textCopy: displayId
      }),
      undefined
    );
  });
});
