import { fireEvent, render } from '@testing-library/react';
import AutoAmount from './index';

jest.mock('@alf/uikit', () => ({
  Button: ({ children, ...props }: { children: React.ReactNode }) => (
    <button {...props}>{children}</button>
  ),
  Box: ({ children, ...props }: { children: React.ReactNode }) => (
    <div {...props}>{children}</div>
  )
}));

jest.mock('@namespace/common/src/common/Amount', () => ({
  Amount: ({ amount, ...props }: { amount: string }) => (
    <span {...props}>{amount}</span>
  )
}));

describe('forms/src/components/AutoAmount', () => {
  it('should call onClick handler', () => {
    const amounts = [10];
    const setValue = jest.fn();
    const { container } = render(
      <AutoAmount
        name=""
        setValue={setValue}
        amounts={amounts}
        buttonClassName="button"
      />
    );
    const buttonNode = container.querySelector('.button') as HTMLButtonElement;
    fireEvent.click(buttonNode);

    expect(setValue).toHaveBeenCalledTimes(1);
  });

  it('should render without props', () => {
    const { container } = render(<AutoAmount name="" setValue={() => {}} />);
    expect(container).toMatchSnapshot();
  });
});
