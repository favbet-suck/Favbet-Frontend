import { render } from '@testing-library/react';
import { SERVICE_IDS, SERVICE_IDS_TYPES_MAP } from '@namespace/bets';
import { useEventFields } from '../../../store/selectors/event/selectors/eventFields';
import { Scoreboards } from './index';
import { PreMatchScoreboard } from './PreMatch';

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn().mockReturnValue({
    f: {
      getDateTime: jest.fn(() => ({ toFormat: jest.fn() })),
      getFormat: jest.fn(),
      getFormats: jest.fn(() => ({
        EVENTS_DETAILS_DATE: 'dd.MM'
      }))
    },
    t: jest.fn()
  }),
  i18nActions: {
    SET_INITIAL_LANG_TRANSLATIONS: jest.fn()
  }
}));

jest.mock('@namespace/layout', () => ({
  WRAPPER_TYPES: {
    PRE_MATCH_ROUTES_WRAPPER: 'PRE_MATCH_ROUTES_WRAPPER'
  }
}));

jest.mock('@namespace/helpers', () => ({
  ...jest.requireActual('@namespace/helpers')
}));

jest.mock('@namespace/helpers', () => ({
  ...jest.requireActual('@namespace/helpers')
}));

jest.mock('@namespace/cms', () => ({
  useSiteSettings: jest.fn().mockReturnValue({}),
  useSportsSettings: jest.fn().mockReturnValue({})
}));

jest.mock('../../../store/selectors/event/selectors/eventFields');

describe('@sports/src/common/OneEvent/Scoreboards/index.js', () => {
  it('Scoreboard render', () => {
    useEventFields.mockImplementation(() => ({}));
    const { container } = render(<Scoreboards eventId={1} />);
    expect(container).toMatchSnapshot();
  });

  it('Should render null if serviceId is 1 (live)', () => {
    useEventFields.mockImplementation(() => ({
      serviceId: SERVICE_IDS[SERVICE_IDS_TYPES_MAP.LIVE]
    }));
    const { container } = render(<Scoreboards eventId={1} />);
    const { container: expectedContainer } = render(null);

    expect(container).toEqual(expectedContainer);
  });

  it('Should render PreMatchScoreboard if serviceId is 0 (not started)', () => {
    useEventFields.mockImplementation(() => ({
      serviceId: SERVICE_IDS[SERVICE_IDS_TYPES_MAP.PRE_MATCH]
    }));
    const { container } = render(<Scoreboards eventId={1} />);
    const { container: expectedScoreboard } = render(
      <PreMatchScoreboard eventId={1} />
    );
    expect(container).toEqual(expectedScoreboard);
  });
});
