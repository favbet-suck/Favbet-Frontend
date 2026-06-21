import { render } from '@testing-library/react';
import { DevelopmentInfo } from './index';

jest.mock('@namespace/icons2', () => ({
  Image: (props: Record<string, unknown>) => (
    <div data-testid="Image" {...props} />
  )
}));

describe('DevelopmentInfo', () => {
  it('should render correct layout', () => {
    const { container } = render(<DevelopmentInfo />);

    expect(container).toMatchSnapshot();
  });
});
