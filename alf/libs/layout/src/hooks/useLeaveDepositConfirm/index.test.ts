import { act, renderHook } from '@testing-library/react';
import { useGeneralRoutes } from '@namespace/cms';
import { getIsExternalUrl } from '@namespace/helpers';
import { useLocation } from '@namespace/i18n';
import { useLeaveDepositConfirm } from './index';

jest.mock('@namespace/cms', () => ({
  useGeneralRoutes: jest.fn()
}));
jest.mock('@namespace/i18n', () => ({
  useLocation: jest.fn()
}));
jest.mock('@namespace/helpers', () => ({
  ...jest.requireActual('@namespace/helpers'),
  getIsExternalUrl: jest.fn()
}));

describe('useLeaveDepositConfirm', () => {
  let setIsBackClicked: jest.Mock;
  let setIsMenuClicked: jest.Mock;
  let setIsShowPopup: jest.Mock;
  let setRedirectUrl: jest.Mock;

  beforeEach(() => {
    jest.clearAllMocks();

    setIsBackClicked = jest.fn();
    setIsMenuClicked = jest.fn();
    setIsShowPopup = jest.fn();
    setRedirectUrl = jest.fn();

    (useGeneralRoutes as jest.Mock).mockReturnValue({ deposit: '/deposit' });
  });

  const setupHook = () =>
    renderHook(() =>
      useLeaveDepositConfirm({
        setIsBackClicked,
        setIsMenuClicked,
        setIsShowPopup,
        setRedirectUrl
      })
    );

  const fireClickEvent = (target: HTMLElement) => {
    const event = new MouseEvent('click', { bubbles: true });
    Object.defineProperty(event, 'target', { value: target });
    document.dispatchEvent(event);
  };

  it('registers and cleans up event listener on deposit page', () => {
    const addSpy = jest.spyOn(document, 'addEventListener');
    const removeSpy = jest.spyOn(document, 'removeEventListener');

    (useLocation as jest.Mock).mockReturnValue({
      pathname: '/deposit/',
      search: ''
    });

    const { unmount } = setupHook();

    expect(addSpy).toHaveBeenCalledWith('click', expect.any(Function), true);

    unmount();

    expect(removeSpy).toHaveBeenCalledWith('click', expect.any(Function), true);
    expect(setRedirectUrl).toHaveBeenCalledWith(null);
    expect(setIsMenuClicked).toHaveBeenCalledWith(false);
    expect(setIsBackClicked).toHaveBeenCalledWith(false);
  });

  it('does not register event listener if not on deposit page', () => {
    const addSpy = jest.spyOn(document, 'addEventListener');

    (useLocation as jest.Mock).mockReturnValue({
      pathname: '/register/',
      search: ''
    });

    setupHook();

    expect(addSpy).not.toHaveBeenCalled();
  });

  it('handles click on internal link', () => {
    (useLocation as jest.Mock).mockReturnValue({
      pathname: '/deposit/',
      search: ''
    });

    (getIsExternalUrl as jest.Mock).mockReturnValue(false);

    const link = document.createElement('a');
    link.href = '/promotions/';

    const child = document.createElement('span');
    link.appendChild(child);
    document.body.appendChild(link);

    const { unmount } = setupHook();

    act(() => {
      fireClickEvent(child);
    });

    expect(setIsShowPopup).toHaveBeenCalledWith(true);
    expect(setRedirectUrl).toHaveBeenCalledWith('/promotions/');

    unmount();
  });

  it('handles click on menu item', () => {
    (useLocation as jest.Mock).mockReturnValue({
      pathname: '/deposit/',
      search: ''
    });

    const menu = document.createElement('div');
    menu.dataset.role = 'bottom-navigation-menu-item-menu';

    const child = document.createElement('span');
    menu.appendChild(child);
    document.body.appendChild(menu);

    const { unmount } = setupHook();

    act(() => {
      fireClickEvent(child);
    });

    expect(setIsShowPopup).toHaveBeenCalledWith(true);
    expect(setIsMenuClicked).toHaveBeenCalledWith(true);

    unmount();
  });

  it('handles click on back button', () => {
    (useLocation as jest.Mock).mockReturnValue({
      pathname: '/deposit/',
      search: ''
    });

    const back = document.createElement('div');
    back.dataset.role = 'page-header-back-button';

    const child = document.createElement('span');
    back.appendChild(child);
    document.body.appendChild(back);

    const { unmount } = setupHook();

    act(() => {
      fireClickEvent(child);
    });

    expect(setIsShowPopup).toHaveBeenCalledWith(true);
    expect(setIsBackClicked).toHaveBeenCalledWith(true);

    unmount();
  });
});
