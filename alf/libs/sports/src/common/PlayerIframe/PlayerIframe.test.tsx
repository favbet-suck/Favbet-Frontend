import { render } from '@testing-library/react';
import { Iframe } from '@alf/uikit';
import { PlayerIframe } from './index';

jest.mock('@alf/uikit', () => ({
  Iframe: jest.fn()
}));

jest.mock('@alf/uikit/src/components/Iframe', () => ({
  IframeProps: () => null
}));

jest.mock('@namespace/common', () => ({
  PLAYBACK_ANALYTICS_DELAY: 0
}));

let isPrerenderRef: jest.Mock;

jest.mock('@namespace/helpers', () => {
  const IS_PRERENDER = jest.fn().mockReturnValue(false);
  isPrerenderRef = IS_PRERENDER;

  return new Proxy(jest.requireActual('@namespace/helpers'), {
    get: (target, prop) =>
      prop === 'IS_PRERENDER' ? IS_PRERENDER() : target[prop]
  });
});

describe('PlayerIframe', () => {
  beforeAll(() => {
    jest.useFakeTimers();
  });

  afterAll(() => {
    jest.useRealTimers();
  });

  beforeEach(() => {
    isPrerenderRef.mockReturnValue(false);
  });

  it('should render Iframe with provided attributes', () => {
    render(<PlayerIframe src="qwe" a={1} b={2} c="asd" />);

    expect(Iframe).toHaveBeenCalledWith(
      { src: 'qwe', a: 1, b: 2, c: 'asd' },
      undefined
    );
  });

  it('should not render if IS_PRERENDER=true', async () => {
    isPrerenderRef.mockReturnValue(true);

    render(<PlayerIframe src="qwe" />);

    expect(Iframe).not.toHaveBeenCalled();
  });

  it('should call trackBroadcast after 3 seconds', () => {
    const trackBroadcast = jest.fn();
    render(<PlayerIframe src="qwe" trackBroadcast={trackBroadcast} />);

    jest.advanceTimersByTime(3000);

    expect(trackBroadcast).toHaveBeenCalledTimes(1);
  });

  it('should not call trackBroadcast before 3 seconds', () => {
    isPrerenderRef.mockReturnValue(true);
    const trackBroadcast = jest.fn();
    render(<PlayerIframe src="qwe" trackBroadcast={trackBroadcast} />);

    jest.advanceTimersByTime(2000);

    expect(trackBroadcast).not.toHaveBeenCalled();
  });

  it('should not call trackBroadcast if IS_PRERENDER=true', () => {
    const trackBroadcast = jest.fn();
    isPrerenderRef.mockReturnValue(true);

    render(<PlayerIframe src="qwe" trackBroadcast={trackBroadcast} />);

    jest.advanceTimersByTime(3000);

    expect(trackBroadcast).not.toHaveBeenCalled();
  });

  it('should not call trackBroadcast if component unmounts before 3 seconds', () => {
    isPrerenderRef.mockReturnValue(true);

    const trackBroadcast = jest.fn();
    const { unmount } = render(
      <PlayerIframe src="qwe" trackBroadcast={trackBroadcast} />
    );

    jest.advanceTimersByTime(2000);
    unmount();

    expect(trackBroadcast).not.toHaveBeenCalled();
  });
});
