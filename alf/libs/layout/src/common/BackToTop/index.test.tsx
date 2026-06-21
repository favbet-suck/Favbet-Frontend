import { render } from '@testing-library/react';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import { scrollTo } from '@namespace/helpers';
import BackToTop from './index';

jest.mock('@namespace/common', () => ({
  lazyComponent: jest.fn()
}));

jest.mock('@namespace/analytics', () => ({
  logAction: jest.fn(),
  LOG_ACTIONS: { BACK_TO_TOP: 'BACK_TO_TOP' }
}));

jest.mock('@namespace/helpers', () => ({
  scrollTo: jest.fn(),
  ...jest.requireActual('@namespace/helpers/src/constants')
}));

jest.mock('@namespace/cms', () => ({
  useConfig: jest.fn().mockReturnValue({ config: {} })
}));

describe('BackToTop', () => {
  beforeEach(() => {
    document.body.innerHTML = `
      <div class="scrollable-column"></div>
      <div class="scrollable-column"></div>
    `;
  });

  it('should call scrollTo and logAction on click', () => {
    const { container } = render(
      <BackToTop id="123" customButtonIcon="" className="test" />
    );

    const button = container.querySelector(
      '[data-role="footer-back-to-top-button"]'
    );

    button?.dispatchEvent(new MouseEvent('click', { bubbles: true }));

    expect(scrollTo).toHaveBeenCalledTimes(1);
    expect(logAction).toHaveBeenCalledWith(LOG_ACTIONS.BACK_TO_TOP);
  });

  it('should call scrollTo with custom icon and logAction on click', () => {
    const { container } = render(
      <BackToTop
        id="123"
        customButtonIcon="/minio/footer/customTop.svg"
        className="test"
      />
    );

    const button = container.querySelector(
      '[data-role="footer-back-to-top-button-new"]'
    );

    button?.dispatchEvent(new MouseEvent('click', { bubbles: true }));

    expect(scrollTo).toHaveBeenCalledTimes(1);
    expect(logAction).toHaveBeenCalledWith(LOG_ACTIONS.BACK_TO_TOP);
  });
});
