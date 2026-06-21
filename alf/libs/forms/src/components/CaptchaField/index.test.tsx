import { render } from '@testing-library/react';
import Captcha from './index';

jest.mock('@alf/uikit', () => ({
  AText: ({ ...props }) => global.mockComponent('AText')(props),
  Box: ({ ...props }) => global.mockComponent('Box')(props)
}));

jest.mock('@namespace/common', () => ({
  Captcha: ({ ...props }) => global.mockComponent('Captcha')(props)
}));

jest.mock('../../common/InputField', () => ({
  __esModule: true,
  default: ({ ...props }) => global.mockComponent('InputField')(props)
}));

describe('forms/src/components/Captcha', () => {
  it('should render without props', () => {
    const { container } = render(<Captcha name="" />);
    expect(container).toMatchSnapshot();
  });

  it('should render with label', () => {
    const { container } = render(<Captcha name="" label="testLabel" />);
    expect(container).toMatchSnapshot();
  });
});
