import { render } from '@testing-library/react';
import FilterItem from './FilterItem';

describe('libs/sports/src/common/Filters', () => {
  it('should render "bet-info-wrapper"', () => {
    const { container } = render(
      <FilterItem
        isActive={false}
        value="value"
        onSetFilter={() => {}}
        data-role="test"
      />
    );

    const result = container.querySelector(
      '[data-role="test-filter-item-value"]'
    );

    expect(result).toBeInTheDocument();
  });

  it('should render with active data role', () => {
    const { container } = render(
      <FilterItem
        isActive={true}
        value={null}
        onSetFilter={() => {}}
        data-role="filter"
      />
    );

    const result = container.querySelector(
      '[data-role="event-line-base-header-filter-item-active"]'
    );

    expect(result).toBeInTheDocument();
  });
});
