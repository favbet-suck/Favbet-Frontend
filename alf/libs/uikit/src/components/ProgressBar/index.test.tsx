import { render, screen } from '@testing-library/react';
import { ProgressBar } from './index';

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn().mockReturnValue({ t: jest.fn((value) => value) }),
  LocalizedLink: jest.fn()
}));

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useContext: jest.fn(() => []),
  useState: jest.fn(() => [false, () => true]),
  useCallback: jest.fn((val) => val)
}));

describe('@alf-uikit/src/components/ProgressBar', () => {
  it('should render ProgressBar with default params', () => {
    const { container } = render(
      <ProgressBar currentValue={0} totalValue={0} />
    );
    expect(container).toMatchSnapshot();
  });

  it('should render ProgressBar with additional params', () => {
    const { container } = render(
      <ProgressBar currentValue={2} totalValue={2} isReversed={true} />
    );
    expect(container).toMatchSnapshot();
  });

  it('clamps width to 100% when currentValue > totalValue', () => {
    render(<ProgressBar currentValue={250} totalValue={200} />);
    const progressEl = screen.getByTestId('progress-bar-value');
    expect(progressEl).toHaveStyle({ width: '100%' });
  });

  it('clamps width to 100% when currentValue === totalValue', () => {
    render(<ProgressBar currentValue={200} totalValue={200} />);
    const progressEl = screen.getByTestId('progress-bar-value');
    expect(progressEl).toHaveStyle({ width: '100%' });
  });

  it('clamps width to 0% when currentValue is negative', () => {
    render(<ProgressBar currentValue={-50} totalValue={200} />);
    const progressEl = screen.getByTestId('progress-bar-value');
    expect(progressEl).toHaveStyle({ width: '0%' });
  });

  it('clamps width to 0% when totalValue is 0', () => {
    render(<ProgressBar currentValue={50} totalValue={0} />);
    const progressEl = screen.getByTestId('progress-bar-value');
    expect(progressEl).toHaveStyle({ width: '0%' });
  });
});
