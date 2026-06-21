import { fireEvent, render } from '@testing-library/react';
import { Rule } from '../../../../types';
import Control from './index';

jest.mock('@alf/uikit', () => ({
  Label: ({ children, ...props }: { children: React.ReactNode }) => (
    <div {...props}>{children}</div>
  ),
  Box: ({ children, ...props }: { children: React.ReactNode }) => (
    <div {...props}>{children}</div>
  ),
  AText: ({ children, ...props }: { children: React.ReactNode }) => (
    <div {...props}>{children}</div>
  )
}));

jest.mock('@namespace/themes', () => ({
  useThemeComponents: jest.fn(() => ({}))
}));

jest.mock('../RulesList', () => ({
  __esModule: true,
  default: ({ children, ...props }: { children?: React.ReactNode }) => (
    <div {...props}>{children}</div>
  )
}));

describe('forms/src/components/PasswordField/Control', () => {
  it('should render with rulesList', () => {
    const rulesList = [
      { label: 'testRule', rules: 'lessMore' }
    ] satisfies Rule[];
    const onClick = jest.fn();
    const { container } = render(
      <Control onClick={onClick} label="label" ruleList={rulesList} />
    );
    const wrapper = container.querySelector('.wrapper') as Element;
    fireEvent.click(wrapper);
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('should render with error', () => {
    const { container } = render(<Control error="error" />);
    const wrapper = container.querySelector('.wrapper') as Element;
    fireEvent.click(wrapper);
    expect(container).toMatchSnapshot();
  });

  it('should render with hint', () => {
    const { container } = render(<Control hint="hint" />);
    expect(container).toMatchSnapshot();
  });
});
