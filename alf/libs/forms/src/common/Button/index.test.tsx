import { render } from '@testing-library/react';
import Button from './index';

jest.mock('@alf/uikit', () => ({
  Button: ({ ...props }) => global.mockComponent('Button')(props)
}));

describe('forms/src/common/Button', () => {
  it('should call onClick handler', () => {
    const onClick = jest.fn();
    const { container } = render(<Button onClick={onClick} value="testBtn" />);
    const inputNode = container.querySelector('.button') as HTMLInputElement;
    inputNode.click();
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('should not call onClick handler', () => {
    const onClick = jest.fn();
    const { container } = render(<Button value="testBtn" />);
    const inputNode = container.querySelector('.button') as HTMLInputElement;
    inputNode.click();
    expect(onClick).toHaveBeenCalledTimes(0);
  });
});
