import { renderHook, waitFor } from '@testing-library/react';
import { useUserStore } from '@namespace/user/src/store';
import { getUsedSidList } from '../../api/history';
import { useGetUsedSIDList } from './index';

jest.mock('@namespace/user', () => ({}));

jest.mock('../../api/history', () => ({
  getUsedSidList: jest.fn()
}));

describe('useGetUsedSIDList', () => {
  const mockUserId = 12345;

  beforeEach(() => {
    useUserStore.setState({ id: mockUserId });
  });

  it('should return the SID list from the API', async () => {
    const mockSidList = ['sid1', 'sid2', 'sid3'];
    (getUsedSidList as jest.Mock).mockResolvedValue(mockSidList);

    const { result } = renderHook(() => useGetUsedSIDList());

    await waitFor(() => expect(result.current).toEqual(mockSidList));
    expect(getUsedSidList).toHaveBeenCalledWith(mockUserId);
  });

  it('should return the empty array if the API returns nothing', async () => {
    (getUsedSidList as jest.Mock).mockResolvedValue(null);

    const { result } = renderHook(() => useGetUsedSIDList());

    await waitFor(() => expect(result.current).toEqual([]));
    expect(getUsedSidList).toHaveBeenCalledWith(mockUserId);
  });

  it('should handle API errors gracefully', async () => {
    (getUsedSidList as jest.Mock).mockRejectedValue(new Error('API Error'));

    const { result } = renderHook(() => useGetUsedSIDList());

    await waitFor(() => expect(result.current).toEqual([]));
    expect(getUsedSidList).toHaveBeenCalledWith(mockUserId);
  });
});
