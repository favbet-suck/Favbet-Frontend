import { render } from '@testing-library/react';
import { ServiceProperties } from './index';

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn().mockReturnValue({ t: jest.fn((value) => value) })
}));

jest.mock('@alf/uikit', () => ({
  AText: (props) => global.mockComponent('AText')(props),
  Box: (props) => global.mockComponent('Box')(props)
}));

jest.mock('@namespace/payments-sw', () => ({
  useGetServiceProperties: jest
    .fn()
    .mockReturnValue({ amount: 10, type: 'instant', limits: {} })
}));

describe('payments-sw/src/common/ServiceProperties', () => {
  it('should render without props', () => {
    const { container } = render(<ServiceProperties />);
    expect(container).toMatchSnapshot();
  });
});
