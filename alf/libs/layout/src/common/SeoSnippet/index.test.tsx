import { render } from '@testing-library/react';
import { useGeneralRoutes, useOtherSettings } from '@namespace/cms';
import { useLocation } from '@namespace/i18n';
import { HTMLSnippet } from '@namespace/snippets';
import { CollapsedSeoSnippet } from '../CollapsedSeoSnippet';
import { SeoSnippet } from './index';

jest.mock('@namespace/cms', () => ({
  useGeneralRoutes: jest.fn(),
  useOtherSettings: jest.fn()
}));

jest.mock('@namespace/i18n', () => ({
  useLocation: jest.fn()
}));

jest.mock('@namespace/common', () => ({
  useMetaDataStore: jest.fn(() => [])
}));

jest.mock('@namespace/snippets', () => ({
  HTMLSnippet: jest.fn(() => <div>HTMLSnippet</div>)
}));

jest.mock('../CollapsedSeoSnippet', () => ({
  CollapsedSeoSnippet: jest.fn(() => <div>CollapsedSeoSnippet</div>)
}));

jest.mock('@namespace/sports/src/components/EventDetailsSeoSnippet', () => ({
  EventDetailsSeoSnippet: jest.fn(() => <div>EventDetailsSeoSnippet</div>)
}));

describe('SeoSnippet', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    (useGeneralRoutes as jest.Mock).mockReturnValue({
      preMatchEvent: '/sport/event',
      liveEvent: '/live/event'
    });
    (useOtherSettings as jest.Mock).mockReturnValue({});
    (useLocation as jest.Mock).mockReturnValue({ pathname: '/' });
  });

  it('renders EventDetailsSeoSnippet for pre-match path', () => {
    (useLocation as jest.Mock).mockReturnValue({
      pathname: '/sport/event'
    });

    render(<SeoSnippet snippetId="test" className="test-class" />);

    expect(jest.mocked(HTMLSnippet)).not.toHaveBeenCalled();
    expect(jest.mocked(CollapsedSeoSnippet)).not.toHaveBeenCalled();
  });

  it('renders EventDetailsSeoSnippet for live event path', () => {
    (useLocation as jest.Mock).mockReturnValue({ pathname: '/live/event' });

    render(<SeoSnippet snippetId="test" />);

    expect(jest.mocked(HTMLSnippet)).not.toHaveBeenCalled();
    expect(jest.mocked(CollapsedSeoSnippet)).not.toHaveBeenCalled();
  });

  it('renders CollapsedSeoSnippet when collapsedSeoSnippet is true', () => {
    (useOtherSettings as jest.Mock).mockReturnValue({
      collapsedSeoSnippet: true
    });
    const onLoaded = jest.fn();

    render(<SeoSnippet snippetId="test" onLoaded={onLoaded} />);

    expect(jest.mocked(CollapsedSeoSnippet)).toHaveBeenCalledWith(
      { snippetId: 'test', className: undefined, onLoaded, replaceMap: {} },
      undefined
    );
    expect(jest.mocked(HTMLSnippet)).not.toHaveBeenCalled();
  });

  it('renders HTMLSnippet by default', () => {
    const onLoaded = jest.fn();

    render(
      <SeoSnippet snippetId="test" className="default" onLoaded={onLoaded} />
    );

    expect(jest.mocked(HTMLSnippet)).toHaveBeenCalledWith(
      { snippetId: 'test', className: 'default', onLoaded, replaceMap: {} },
      undefined
    );
    expect(jest.mocked(CollapsedSeoSnippet)).not.toHaveBeenCalled();
  });
});
