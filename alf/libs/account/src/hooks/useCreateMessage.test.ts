import { renderHook } from '@testing-library/react';
import { useUserStore } from '@namespace/user/src/store';
import { mailBoxActions } from '../store/mailBox';
import { useCreateMessage } from './useCreateMessage';

jest.mock('@namespace/common', () => ({
  REDIRECT_PARAM: 'redirect='
}));

jest.mock('../store/mailBox', () => ({
  mailBoxActions: {
    CREATE_MESSAGE: jest.fn()
  }
}));

const { CREATE_MESSAGE } = jest.mocked(mailBoxActions);

describe('useCreateMessage', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    useUserStore.setState({ id: 123 });
  });

  it('should create message with userId', async () => {
    (CREATE_MESSAGE as jest.Mock).mockResolvedValue({});

    const { result } = renderHook(() => useCreateMessage());

    await result.current('Test message', 'Test subject');

    expect(CREATE_MESSAGE).toHaveBeenCalledWith(
      123,
      'Test message',
      'Test subject'
    );
  });

  it('should handle message creation error', async () => {
    (CREATE_MESSAGE as jest.Mock).mockRejectedValue(
      new Error('Creation failed')
    );

    const { result } = renderHook(() => useCreateMessage());

    await expect(
      result.current('Test message', 'Test subject')
    ).rejects.toThrow('Creation failed');
  });

  it('should use current userId from store', async () => {
    (CREATE_MESSAGE as jest.Mock).mockResolvedValue({});
    useUserStore.setState({ id: 456 });

    const { result } = renderHook(() => useCreateMessage());

    await result.current('Message', 'Subject');

    expect(CREATE_MESSAGE).toHaveBeenCalledWith(456, 'Message', 'Subject');
  });
});
