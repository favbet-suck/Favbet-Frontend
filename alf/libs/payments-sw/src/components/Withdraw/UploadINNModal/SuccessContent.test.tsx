import { render } from '@testing-library/react';
import ErrorContent from './ErrorContent';

jest.mock('@namespace/icons2', () => ({
  Icon: () => null,
  Image: (props: object) => <div {...props} />
}));

describe('ErrorContent', () => {
  it('should render correct layour', () => {
    const onReset = jest.fn();

    const { container } = render(<ErrorContent onReset={onReset} />);

    expect(container).toMatchSnapshot();
  });
});
