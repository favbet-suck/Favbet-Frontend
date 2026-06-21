import { FieldValues } from 'react-hook-form';
import { render } from '@testing-library/react';
import HookedForm, { CustomFormMethods } from './index';

jest.mock('react-hook-form', () => ({
  FormProvider: ({ children }: { children: React.ReactNode }) => (
    <div>{children}</div>
  )
}));

describe('forms/src/common/HookedForm', () => {
  it('should call onSubmit method', async () => {
    const onSubmit = jest.fn();
    const formMethods = {
      handleSubmit: jest.fn((submit = () => {}) => submit()),
      errors: {}
    } as unknown as CustomFormMethods<FieldValues>;

    const { container } = render(
      <HookedForm onSubmit={onSubmit} formMethods={formMethods}>
        test
      </HookedForm>
    );
    const formNode = container.querySelector('form') as HTMLFormElement;
    formNode.submit();
    expect(onSubmit).toHaveBeenCalledTimes(1);
  });

  it('should call default onSubmit props method', async () => {
    const onSubmit = jest.fn();
    const formMethods = {
      handleSubmit: jest.fn((submit = () => {}) => submit()),
      errors: {}
    } as unknown as CustomFormMethods<FieldValues>;

    const { container } = render(
      <HookedForm formMethods={formMethods}>test</HookedForm>
    );
    const formNode = container.querySelector('form') as HTMLFormElement;
    formNode.submit();
    expect(onSubmit).toHaveBeenCalledTimes(0);
  });
});
