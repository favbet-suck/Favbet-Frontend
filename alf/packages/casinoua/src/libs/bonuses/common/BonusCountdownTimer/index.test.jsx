import { render, screen } from '@testing-library/react';
import { BonusCountdownTimer } from './index';

import styles from './index.module.css';

jest.mock('@namespace/helpers', () => ({
  useCountdown: jest.fn().mockReturnValue({
    days: '10',
    hours: '05',
    minutes: '30',
    seconds: '45'
  }),
  COLOR_SCHEME_DARK: 'dark'
}));

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn().mockReturnValue({
    t: jest.fn((key) => key)
  })
}));

describe('libs/bonuses/common/BonusCountdownTimer', () => {
  test('Displays correct `days`, `hours`, `minutes`, and `seconds` values', () => {
    render(<BonusCountdownTimer time={10000} title="Time Left" />);

    expect(screen.getByText('10')).toBeInTheDocument();
    expect(screen.getByText('05')).toBeInTheDocument();
    expect(screen.getByText('30')).toBeInTheDocument();
    expect(screen.getByText('45')).toBeInTheDocument();
  });

  test("Renders `title` on top if `titlePosition='top'`", () => {
    const { container } = render(
      <BonusCountdownTimer time={10000} title="Time Left" titlePosition="top" />
    );
    expect(container.querySelector(`.${styles.titleTop}`)).toBeInTheDocument();
  });

  test('Calls `t()` with correct translation keys', () => {
    const { getByText } = render(
      <BonusCountdownTimer time={10000} title="Time Left" />
    );

    expect(
      getByText('web.personaloffice.bonuses.timer.days')
    ).toBeInTheDocument();
    expect(
      getByText('web.personaloffice.bonuses.timer.hours')
    ).toBeInTheDocument();
    expect(
      getByText('web.personaloffice.bonuses.timer.minutes')
    ).toBeInTheDocument();
    expect(
      getByText('web.personaloffice.bonuses.timer.seconds')
    ).toBeInTheDocument();
  });
});
