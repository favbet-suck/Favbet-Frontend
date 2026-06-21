import { fireEvent, render } from '@testing-library/react';
import { CustomFormMethods } from '../../common/HookedForm';
import FormBuilder from './index';

jest.mock('../../common/HookedForm', () => ({
  __esModule: true,
  default: ({ children, ...props }: { children: React.ReactNode }) => (
    <form {...props}>{children}</form>
  )
}));

jest.mock('../../common/HookedUseForm', () => ({
  __esModule: true,
  default: ({ children, ...props }: { children: React.ReactNode }) => (
    <form {...props}>{children}</form>
  )
}));

jest.mock('./buildComponents', () =>
  jest.fn((props: Record<string, unknown>) => <div {...props} />)
);

const mockFormMethods = {
  watch: jest.fn()
} as unknown as CustomFormMethods;

describe('forms/src/components/FormBuilder', () => {
  it('should call onClick handler', () => {
    const onSubmit = jest.fn();
    const { container } = render(
      <FormBuilder
        wrapperClassName="wrapper"
        onSubmit={onSubmit}
        formMethods={mockFormMethods}
        hideButton={true}
      >
        test
      </FormBuilder>
    );
    const formNode = container.querySelector('.wrapper ') as HTMLFormElement;
    fireEvent.submit(formNode);
    expect(onSubmit).toHaveBeenCalledTimes(1);
  });

  it('should render with default params', () => {
    const { container } = render(<FormBuilder />);
    const formNode = container.querySelector('form') as HTMLFormElement;
    fireEvent.submit(formNode);
    expect(container).toMatchSnapshot();
  });

  it('should render HookedUseForm with hideButton', () => {
    const { container } = render(<FormBuilder hideButton={true} />);
    expect(container).toMatchSnapshot();
  });

  it('should render HookedForm without hideButton', () => {
    const { container } = render(
      <FormBuilder formMethods={mockFormMethods as CustomFormMethods} />
    );
    expect(container).toMatchSnapshot();
  });

  it('should render HookedUseForm with passed children', () => {
    const components = [
      {
        type: 'INPUT_FIELD',
        name: 'email',
        label: 'usernameLabel'
      }
    ];
    const { container } = render(
      <FormBuilder components={components}>
        <div />
      </FormBuilder>
    );

    expect(container).toMatchSnapshot();
  });

  it('should render HookedUseForm without passed children', () => {
    const { container } = render(<FormBuilder formMethods={mockFormMethods} />);
    expect(container).toMatchSnapshot();
  });
});
