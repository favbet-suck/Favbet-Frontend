import { render } from '@testing-library/react';
import PreWagerConfirmModal from './index';

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn().mockReturnValue({
    t: jest.fn((v) => v)
  })
}));

jest.mock('@namespace/common', () => ({
  ConfirmModal: ({ title, ...props }: { title: string }) => (
    <div {...props}>{title}</div>
  )
}));

describe('payments-sw/src/components/Withdraw/PreWagerConfirmModal', () => {
  it('should renders passed translation keys', () => {
    const onClose = jest.fn();
    const onConfirm = jest.fn();
    const title = 'test title';
    const { getByText } = render(
      <PreWagerConfirmModal
        title={title}
        onClose={onClose}
        onConfirm={onConfirm}
      />
    );
    const expected = getByText(title);

    expect(expected).toBeInTheDocument();
  });
});
