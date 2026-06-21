import { ReactNode } from 'react';
import { render } from '@testing-library/react';
import { ATextSizeProps } from '@alf/uikit';
import { IS_LIMIT_DEFAULT } from '../../../constants';
import PeriodInfoMessage from '.';

jest.mock('@alf/uikit', () => ({
  AText: ({ children }: { children: ReactNode }) => <span>{children}</span>
}));

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn().mockReturnValue({
    t: jest.fn((value, params) => `${value}${params ? ` ${params[0]}` : ''}`),
    f: {
      getDateTime: jest.fn(({ date }) => ({
        toFormat: jest.fn(() => date)
      }))
    }
  })
}));

jest.mock(
  '../../../../Limits/components/RemainingLimit/components/Timer',
  () => ({
    Timer: (props: { periodEndDt: string | number; size?: ATextSizeProps }) => (
      <div data-testid="timer" {...props}>
        MockTimer
      </div>
    )
  })
);

describe('libs/responsible-gambling/src/components/SelfExclusion/components/MainPage/PeriodInfoMessage', () => {
  it('should render nothing for default (local) limit', () => {
    const limit = {
      [IS_LIMIT_DEFAULT]: true,
      isEnabled: true,
      period: '',
      reason: '',
      advertising: false,
      activeSince: '',
      activeTill: ''
    };
    const { container } = render(<PeriodInfoMessage limit={limit} />);

    expect(container).toBeEmptyDOMElement();
  });

  it('should render "finish date indefinite', () => {
    const limit = {
      state: undefined,
      period: '',
      isEnabled: true,
      reason: '',
      advertising: false,
      activeSince: '',
      activeTill: ''
    };
    const { getByText } = render(<PeriodInfoMessage limit={limit} />);
    const result = getByText(
      'responsibleGambling.exclusionLimit.finishDateIndefinite'
    );

    expect(result).toBeInTheDocument();
  });

  it('should render "early cancellation', () => {
    const limit = {
      state: 'cancelled',
      period: '',
      activeTill: 1717770158,
      isEnabled: true,
      reason: '',
      advertising: false,
      activeSince: ''
    };
    const { getByText } = render(<PeriodInfoMessage limit={limit} />);
    const result = getByText(
      'web.personaloffice.responsiblegambling.exclusionlimit.earlycancellation 1717770158000'
    );

    expect(result).toBeInTheDocument();
  });

  it('should render "finish date finite" with period', () => {
    const limit = {
      state: '',
      period: 604800,
      activeTill: 1717770158,
      isEnabled: true,
      reason: '',
      advertising: false,
      activeSince: ''
    };
    const { getByText } = render(<PeriodInfoMessage limit={limit} />);
    const result = getByText(
      'responsibleGambling.exclusionLimit.finishDate 1717770158000'
    );

    expect(result).toBeInTheDocument();
  });

  it('should render "finish date finite" with period for cancelled limit', () => {
    const limit = {
      state: 'cancelled',
      period: 604800,
      activeTill: 1717770158,
      isEnabled: true,
      reason: '',
      advertising: false,
      activeSince: ''
    };
    const { getByText } = render(<PeriodInfoMessage limit={limit} />);
    const result = getByText(
      'responsibleGambling.exclusionLimit.finishDate 1717770158000'
    );

    expect(result).toBeInTheDocument();
  });
});
