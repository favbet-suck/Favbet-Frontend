import { act, renderHook } from '@testing-library/react';
import { SiteSettingsContext } from '@namespace/cms';
import { useUserStore } from '@namespace/user/src/store';
import { getZendeskClassicChatUser } from '../../api/getZendeskChatUser';
import { useZendeskAuthToken } from './hooks/useZendeskAuthToken';
import { useZendesk } from './index';

jest.mock('./hooks/useZendeskAuthToken', () => ({
  useZendeskAuthToken: jest.fn()
}));

jest.mock('../../api/getZendeskChatUser', () => ({
  getZendeskClassicChatUser: jest.fn()
}));

const useZendeskAuthTokenMock = useZendeskAuthToken as jest.Mock;
const getZendeskClassicChatUserMock = getZendeskClassicChatUser as jest.Mock;

const renderUseZendesk = (zendeskChat?: {
  key?: string;
  isClassic?: boolean;
}) =>
  renderHook(() => useZendesk(), {
    wrapper: ({ children }) => (
      <SiteSettingsContext.Provider
        value={[
          {
            supportSettings: {
              zendeskChat
            }
          }
        ]}
      >
        {children}
      </SiteSettingsContext.Provider>
    )
  });

describe('useZendesk', () => {
  beforeEach(() => {
    document.body.innerHTML = '';
    window.zE = jest.fn() as unknown as ZendeskAPI;
  });

  it('loads classic widget script and opens chat', async () => {
    useUserStore.setState({ role: 'user' });
    useZendeskAuthTokenMock.mockReturnValue(null);
    getZendeskClassicChatUserMock.mockResolvedValue({
      data: { jwt: 'classic' }
    });

    renderUseZendesk({ key: 'abc', isClassic: true });

    const showPromise = act(async () => {
      const promise = window.ShowSupport?.();
      const script = document.getElementById('ze-snippet') as HTMLScriptElement;
      script.dispatchEvent(new Event('load'));
      await promise;
    });

    await showPromise;

    expect(window.zE).toHaveBeenCalledWith('webWidget', 'hide');
    expect(window.zE).toHaveBeenCalledWith('webWidget', 'show');
    expect(window.zE).toHaveBeenCalledWith('webWidget', 'open');
    expect(window.zESettings?.webWidget?.chat?.connectOnPageLoad).toEqual(
      false
    );

    const jwtFn =
      window.zESettings?.webWidget?.authenticate?.chat?.jwtFn || null;
    const callback = jest.fn();
    jwtFn?.(callback);
    await act(async () => {
      await Promise.resolve();
    });
    expect(getZendeskClassicChatUserMock).toHaveBeenCalledTimes(1);
    expect(callback).toHaveBeenCalledWith('classic');
  });

  it('logs in messenger user when jwt is available', async () => {
    useUserStore.setState({ role: 'user' });
    useZendeskAuthTokenMock.mockReturnValue('jwt');

    renderUseZendesk({ key: 'abc', isClassic: false });

    const loginCall = (window.zE as jest.Mock).mock.calls.find(
      (call) => call[1] === 'loginUser'
    );
    expect(loginCall?.[0]).toEqual('messenger');
    const loginFn = loginCall?.[2] as (cb: (token: string) => void) => void;
    const callback = jest.fn();
    loginFn(callback);
    expect(callback).toHaveBeenCalledWith('jwt');
  });

  it('logs out when user is not logged in', () => {
    useUserStore.setState({ role: 'guest' });
    useZendeskAuthTokenMock.mockReturnValue(null);

    renderUseZendesk({ key: 'abc', isClassic: false });

    expect(window.zE).toHaveBeenCalledWith('messenger', 'logoutUser');
  });
});
