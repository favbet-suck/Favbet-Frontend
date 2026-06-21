import { render, screen } from '@testing-library/react';
import Control from './index';

jest.mock('@alf/uikit', () => ({
  Box: ({ ...props }) => global.mockComponent('Box')(props),
  Label: ({ ...props }) => global.mockComponent('Label')(props),
  AText: ({ ...props }) => global.mockComponent('AText')(props)
}));

jest.mock('@namespace/common', () => ({
  Amount: ({
    amount,
    ...props
  }: { amount: string } & Record<string, unknown>): React.ReactNode => (
    <span {...props}>{amount}</span>
  )
}));

describe('forms/src/common/Control', () => {
  it('should call onClick handler', () => {
    const onClick = jest.fn();
    const label = 'test';
    const hint = 'hint';
    const error = '';
    const { container } = render(
      <Control onClick={onClick} label={label} hint={hint} error={error} />
    );
    (container.firstChild as HTMLElement).click();
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('should show error text', async () => {
    const label = 'test';
    const hint = 'hint';
    const error = 'error';
    render(<Control label={label} hint={hint} error={error} />);
    const errorNode = await screen.queryAllByText(error);
    expect(errorNode.length).toBe(1);
  });

  it('should call Controll with default props', async () => {
    const error = 'error';
    const { container } = render(<Control />);
    (container.firstChild as HTMLElement).click();
    const errorNode = await screen.queryAllByText(error);
    expect(errorNode.length).toBe(0);
  });
});
