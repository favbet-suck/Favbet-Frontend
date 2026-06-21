import { render } from '@testing-library/react';
import { UnverifiedUserServiceProperties } from './index';

jest.mock('@alf/uikit', () => ({
  AText: (props: unknown) => global.mockComponent('AText')(props),
  Box: (props: unknown) => global.mockComponent('Box')(props)
}));

jest.mock('../../../hooks', () => ({
  useGetServiceProperties: jest.fn().mockReturnValue({
    amount: 1.5,
    limits: { min: '100 UAH', max: '200 UAH' }
  })
}));

describe('payments-sw/src/common/UnverifiedUserServiceProperties', () => {
  it('should render correct layour', () => {
    const { container } = render(<UnverifiedUserServiceProperties />);

    expect(container).toMatchSnapshot();
  });
});
