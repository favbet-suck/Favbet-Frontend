import { render, screen } from '@testing-library/react';
import { SPORT_IDS } from '../../../../constants';
import { useEventFields } from '../../../../store';
import { PreMatchScoreboard } from './index';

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
  })
}));

jest.mock('@namespace/common', () => ({
  lazyComponent: jest.fn()
}));

jest.mock('../../../../store');

describe('@sports/src/common/OneEvent/Scoreboards/PreMatch/index.js', () => {
  it('PreMatchScoreboard is render', () => {
    useEventFields.mockImplementation(() => ({}));

    const { container } = render(<PreMatchScoreboard />);
    expect(container).toMatchSnapshot();
  });

  it('Participants names are rendered correctly', () => {
    useEventFields.mockImplementation(() => ({
      eventName: 'event name',
      participants: [
        { participantName: 'first participant' },
        { participantName: 'second participant' }
      ]
    }));

    render(<PreMatchScoreboard eventId={1} />);
    // expect(screen.queryByText('first participant').className).toMatch(
    //   'participantFirst'
    // );
    // expect(screen.queryByText('second participant').className).toMatch(
    //   'participantSecond'
    // );
    expect(screen.queryByText('event name')).toBeFalsy();
  });

  it('Participants is "eventName" if participants are more than 2 and have specific sportId', () => {
    useEventFields.mockImplementation(() => ({
      eventName: 'event name',
      sportId: SPORT_IDS.NASCAR,
      participants: [
        { participantName: 'first participant' },
        { participantName: 'second participant' },
        { participantName: 'extra participant' }
      ]
    }));

    render(<PreMatchScoreboard eventId={1} />);
    expect(screen.queryByText('first participant')).toBeFalsy();
    expect(screen.queryByText('second participant')).toBeFalsy();
    expect(screen.queryByText('event name')).toBeTruthy();
  });

  it('Participants is "eventName" if participant is 1 and have specific sportId', () => {
    useEventFields.mockImplementation(() => ({
      eventName: 'event name',
      sportId: SPORT_IDS.NASCAR,
      participants: [{ participantName: 'first participant' }]
    }));

    render(<PreMatchScoreboard eventId={1} />);
    expect(screen.queryByText('first participant')).toBeFalsy();
    expect(screen.queryByText('event name')).toBeTruthy();
  });
});
