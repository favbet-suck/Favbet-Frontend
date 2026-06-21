import { render } from '@testing-library/react';
import SuccessContent from './SuccessContent';

jest.mock('@namespace/icons2', () => ({
  Image: (props: object) => <div {...props} />
}));

describe('SuccessContent', () => {
  it('should render correct layour', () => {
    const { container } = render(<SuccessContent />);

    expect(container).toMatchSnapshot();
  });
});
