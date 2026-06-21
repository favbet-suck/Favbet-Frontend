import { render, screen } from '@testing-library/react';
import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import {
  bonusSystemStates,
  bsBonusesAggregatedStatusesMap
} from '../../constants';
import StatusLabel from './index';

jest.mock('clsx', () => jest.fn((...args) => args.filter(Boolean).join(' ')));

jest.mock('@alf/uikit', () => ({
  AText: jest.fn(({ children, ...props }) => (
    <span
      data-testid={props['data-testid']}
      data-role={props['data-role']}
      {...props}
    >
      {children}
    </span>
  )),
  Box: jest.fn(({ children, ...props }) => (
    <div data-role={props['data-role']} {...props}>
      {children}
    </div>
  ))
}));

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn()
}));

describe('StatusLabel', () => {
  const mockT = jest.fn();
  const mockUseI18n = useI18n as jest.Mock;
  const mockAText = AText as unknown as jest.Mock;
  const mockBox = Box as unknown as jest.Mock;

  beforeEach(() => {
    mockT.mockImplementation((key: string) => key);
    mockUseI18n.mockReturnValue({ t: mockT });
    jest.clearAllMocks();
  });

  it('should render with required props', () => {
    render(<StatusLabel status="inProgress" className="" />);

    expect(screen.getByTestId('status-label')).toBeInTheDocument();
  });

  it('should call useI18n hook', () => {
    render(<StatusLabel status="inProgress" className="" />);

    expect(mockUseI18n).toHaveBeenCalled();
  });

  it('should pass correct props to Box component', () => {
    render(<StatusLabel status="inProgress" className="custom-class" />);

    expect(mockBox).toHaveBeenCalledWith(
      {
        align: 'center',
        className: expect.stringContaining('custom-class'),
        'data-role': 'status-block',
        children: expect.any(Object)
      },
      undefined
    );
  });

  it('should pass correct props to AText component with default size', () => {
    render(<StatusLabel status="inProgress" className="" />);

    expect(mockAText).toHaveBeenCalledWith(
      {
        breed: 'BU',
        size: 'xs',
        className: expect.any(String),
        'data-testid': 'status-label',
        'data-role': 'status-label',
        children: 'web.personaloffice.bonuses.status.inProgress'
      },
      undefined
    );
  });

  it('should use custom textSize when provided', () => {
    render(<StatusLabel status="inProgress" className="" textSize="m" />);

    expect(mockAText).toHaveBeenCalledWith(
      expect.objectContaining({
        size: 'm'
      }),
      undefined
    );
  });

  it('should handle completed status translation', () => {
    const completedStatus =
      bsBonusesAggregatedStatusesMap[bonusSystemStates.COMPLETED];
    render(<StatusLabel status={completedStatus} className="" />);

    expect(mockT).toHaveBeenCalledWith(
      'web.personaloffice.bonuses.status.completed'
    );
  });

  it('should handle regular status translation', () => {
    render(<StatusLabel status="inProgress" className="" />);

    expect(mockT).toHaveBeenCalledWith(
      'web.personaloffice.bonuses.status.inProgress'
    );
  });

  it('should handle custom classNames object', () => {
    const customClassNames = {
      labelContainer: 'custom-container',
      labelText: 'custom-text'
    };

    render(
      <StatusLabel
        status="inProgress"
        className=""
        classNames={customClassNames}
      />
    );

    expect(mockBox).toHaveBeenCalledWith(
      expect.objectContaining({
        className: expect.stringContaining('custom-container')
      }),
      undefined
    );

    expect(mockAText).toHaveBeenCalledWith(
      expect.objectContaining({
        className: expect.stringContaining('custom-text')
      }),
      undefined
    );
  });
});
