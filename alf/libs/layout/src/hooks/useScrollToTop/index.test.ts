import { renderHook } from '@testing-library/react';
import { FormFactor } from '@namespace/device';
import { scrollTo } from '@namespace/helpers';
import { useScrollToTop } from './index';

jest.mock('@namespace/helpers', () => ({
  ...jest.requireActual('@namespace/helpers'),
  scrollTo: jest.fn()
}));

describe('useScrollToTop', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  const setup = (props: {
    pageType: FormFactor;
    pathname: string;
    isDisablePageAutoScroll?: boolean;
  }) =>
    renderHook(() =>
      useScrollToTop({
        pageType: props.pageType,
        pathname: props.pathname,
        isDisablePageAutoScroll: props.isDisablePageAutoScroll ?? false
      })
    );

  it('calls scrollTo when isDisablePageAutoScroll is false and no hash in URL', () => {
    setup({
      pageType: 'desktop',
      pathname: '/test',
      isDisablePageAutoScroll: false
    });

    expect(scrollTo).toHaveBeenCalledWith({
      timeout: 200,
      behavior: 'instant'
    });
  });

  it('does not call scrollTo when isDisablePageAutoScroll is true', () => {
    setup({
      pageType: 'desktop',
      pathname: '/test',
      isDisablePageAutoScroll: true
    });

    expect(scrollTo).not.toHaveBeenCalled();
  });

  it('does not call scrollTo when there is a hash in URL', () => {
    window.location.hash = '3212512512';

    setup({
      pageType: 'desktop',
      pathname: '/test',
      isDisablePageAutoScroll: false
    });

    expect(scrollTo).not.toHaveBeenCalled();
  });
});
