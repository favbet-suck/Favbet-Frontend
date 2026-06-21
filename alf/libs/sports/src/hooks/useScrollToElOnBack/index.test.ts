import { renderHook } from '@testing-library/react';
import { path } from 'ramda';
import { useComponentSettings } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import { useLocation } from '@namespace/i18n';
import { useScrollToElOnBack } from './index';

jest.mock('@namespace/i18n', () => ({
  useLocation: jest.fn()
}));

jest.mock('@namespace/device', () => ({
  useDeviceStore: jest.fn()
}));

jest.mock('@namespace/cms', () => ({
  useComponentSettings: jest.fn(),
  useOtherSettings: jest.fn()
}));

jest.mock('ramda', () => ({
  ...jest.requireActual('ramda'),
  path: jest.fn()
}));

describe('useScrollToElOnBack', () => {
  let mockIntersectionObserver: jest.Mock;
  const observeMock = jest.fn();

  beforeEach(() => {
    mockIntersectionObserver = jest.fn(function (callback) {
      this.observe = observeMock;
      this.unobserve = jest.fn();

      setTimeout(() => {
        callback([{ intersectionRatio: 0.05 }]);
      }, 0);
    });

    window.IntersectionObserver = mockIntersectionObserver;
    window.scrollTo = jest.fn();
  });

  it('should not scroll if isLoading is true', () => {
    (useLocation as jest.Mock).mockReturnValue({ state: {} });
    (useDeviceStore as unknown as jest.Mock).mockReturnValue({
      isDesktop: true
    });
    (useComponentSettings as jest.Mock).mockReturnValue({ type: 'testType' });
    (path as jest.Mock).mockReturnValue(false);

    renderHook(() => useScrollToElOnBack(true));

    expect(window.scrollTo).not.toHaveBeenCalled();
  });

  it('should not scroll if state.scrollToElSelector is null', () => {
    (useLocation as jest.Mock).mockReturnValue({ state: {} });
    (useDeviceStore as unknown as jest.Mock).mockReturnValue({
      isDesktop: true
    });
    (useComponentSettings as jest.Mock).mockReturnValue({ type: 'testType' });
    (path as jest.Mock).mockReturnValue(false);

    renderHook(() => useScrollToElOnBack(false));

    expect(window.scrollTo).not.toHaveBeenCalled();
  });

  it('should scroll to element when conditions are met', () => {
    document.body.innerHTML = '<div id="test-element"></div>';
    const mockElement = document.querySelector('#test-element');

    (useLocation as jest.Mock).mockReturnValue({
      state: {
        scrollToElSelector: '#test-element',
        scrollToY: 100,
        scrollToComponentType: 'testType'
      }
    });
    (useDeviceStore as unknown as jest.Mock).mockReturnValue({
      isDesktop: true
    });
    (useComponentSettings as jest.Mock).mockReturnValue({ type: 'testType' });
    (path as jest.Mock).mockReturnValue(false);

    renderHook(() => useScrollToElOnBack(false));

    expect(window.scrollTo).toHaveBeenCalledWith({
      left: 0,
      top: 100,
      behavior: 'instant'
    });
    expect(mockIntersectionObserver).toHaveBeenCalled();
    expect(observeMock).toHaveBeenCalledWith(mockElement);
  });

  it('should not scroll if scrollToComponentType does not match', () => {
    (useLocation as jest.Mock).mockReturnValue({
      state: {
        scrollToElSelector: '#test-element',
        scrollToY: 100,
        scrollToComponentType: 'otherType'
      }
    });
    (useDeviceStore as unknown as jest.Mock).mockReturnValue({
      isDesktop: true
    });
    (useComponentSettings as jest.Mock).mockReturnValue({ type: 'testType' });
    (path as jest.Mock).mockReturnValue(false);

    renderHook(() => useScrollToElOnBack(false));

    expect(window.scrollTo).not.toHaveBeenCalled();
  });

  it('should not scroll if disableScrollToEventOnBack is true', () => {
    (useLocation as jest.Mock).mockReturnValue({
      state: {
        scrollToElSelector: '#test-element',
        scrollToY: 100,
        scrollToComponentType: 'testType'
      }
    });
    (useDeviceStore as unknown as jest.Mock).mockReturnValue({
      isDesktop: true
    });
    (useComponentSettings as jest.Mock).mockReturnValue({ type: 'testType' });
    (path as jest.Mock).mockReturnValue(true);

    renderHook(() => useScrollToElOnBack(false));

    expect(window.scrollTo).not.toHaveBeenCalled();
  });
});
