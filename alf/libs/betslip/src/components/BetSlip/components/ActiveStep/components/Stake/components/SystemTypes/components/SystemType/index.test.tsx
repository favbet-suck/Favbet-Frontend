import { render } from '@testing-library/react';
import SystemType from './index';

describe('SystemType', () => {
  it('should render with selected data role if button is selected', () => {
    const { container } = render(
      <SystemType systemTitle="test" selected={true} onClick={() => {}} />
    );

    const result = container.querySelector(
      '[data-role="betslipsystem-type-test selected"]'
    );

    expect(result).toBeInTheDocument();
  });

  it('should render without selected data role', () => {
    const { container } = render(
      <SystemType systemTitle="test" selected={false} onClick={() => {}} />
    );

    const result = container.querySelector(
      '[data-role="betslipsystem-type-test"]'
    );

    expect(result).toBeInTheDocument();
  });
});
