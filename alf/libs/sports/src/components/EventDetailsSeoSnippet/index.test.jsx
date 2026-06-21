import { render } from '@testing-library/react';
import { useEvent } from '../../store';
import { EventDetailsSeoSnippet } from './index';

jest.mock('@namespace/i18n', () => ({
  useI18n: () => ({
    f: {
      getFormats: () => ({})
    },
    t: (x) => x
  })
}));

jest.mock('@namespace/snippets', () => ({
  HTMLSnippet: () => 'SNIPPET'
}));

jest.mock('@namespace/cms', () => ({
  SiteSettingsContext: 'SiteSettingsContext',
  useOtherSettings: jest.fn(() => ({ isSnippetShadowRootEnabled: false }))
}));

jest.mock('../../hooks/useGetPathParams', () => ({
  useGetPathParams: () => ({ eventId: 1 })
}));

jest.mock('../../store', () => ({
  useEvent: jest.fn(),
  useSportsbookStore: () => ({})
}));

describe('EventDetailsSeoSnippet', () => {
  it('should render content for event', () => {
    useEvent.mockReturnValueOnce({ isCachedEvent: false });
    const { container } = render(<EventDetailsSeoSnippet />);

    expect(container).toContainHTML('<div>SNIPPET</div>');
  });

  it('should not render content if event is cached (ended or cancelled)', () => {
    useEvent.mockReturnValueOnce({ isCachedEvent: true });
    const { container } = render(<EventDetailsSeoSnippet />);

    expect(container).toBeEmptyDOMElement();
  });
});
