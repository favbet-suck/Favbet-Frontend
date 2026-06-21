import { render } from '@testing-library/react';
import HookedUseForm from './index';

jest.mock('react-hook-form', () => ({
  FormProvider: ({ children }: { children: React.ReactNode }) => (
    <div>{children}</div>
  ),
  useForm: jest.fn(() => ({
    handleSubmit: jest.fn((submit = () => {}) => submit()),
    formState: {
      errors: []
    }
  }))
}));

describe('forms/src/common/HookedUseForm', () => {
  it('should call onSubmit method', async () => {
    const onSubmit = jest.fn();
    const { container } = render(
      <HookedUseForm onSubmit={onSubmit}>test</HookedUseForm>
    );
    const formNode = container.querySelector('form') as HTMLFormElement;
    formNode.submit();
    expect(onSubmit).toHaveBeenCalledTimes(1);
  });

  it('should call default onSubmit props method', async () => {
    const onSubmit = jest.fn();
    const { container } = render(<HookedUseForm>test</HookedUseForm>);
    const formNode = container.querySelector('form') as HTMLFormElement;
    formNode.submit();
    expect(onSubmit).toHaveBeenCalledTimes(0);
  });
});
