import { render } from '@testing-library/react';
import { List } from './index';

describe('libs/uikit/src/components/Search/component/List', () => {
  it('should render data-role="search-results-container"', () => {
    const { container } = render(
      <List
        items={[]}
        onSelect={() => {
          jest.fn();
        }}
      />
    );
    const result = container.querySelector(
      '[data-role="search-results-container"]'
    );
    expect(result).toBeInTheDocument();
  });
});
