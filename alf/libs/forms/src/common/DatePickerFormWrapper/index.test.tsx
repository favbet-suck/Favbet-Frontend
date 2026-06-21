import { Control, FieldValues } from 'react-hook-form';
import { fireEvent, render, screen } from '@testing-library/react';
import { DateTime } from 'luxon';
import DatePickerFormWrapper from './index';

jest.mock('react-hook-form', () => ({
  Controller: ({
    render: ctrlRender,
    ...props
  }: {
    render: (params: Record<string, unknown>) => React.ReactNode;
  }) => (
    <div {...props}>
      {ctrlRender({ field: { onChange: jest.fn(), value: '' } })}
    </div>
  )
}));

jest.mock('@namespace/widget', () => ({
  IS_WIDGET: jest.fn().mockReturnValue(false)
}));

jest.mock('@alf/uikit', () => ({
  Box: ({ children, ...props }: { children: React.ReactNode }) => (
    <div {...props}>{children}</div>
  ),
  DatePicker: ({ ...props }) => global.mockComponent('DatePicker')(props)
}));

jest.mock(
  '../FormFieldError',
  () =>
    ({ children, ...props }: { children: React.ReactNode }) => (
      <div {...props}>{children}</div>
    )
);

const defaultProps = {
  name: '',
  control: {} as Control<FieldValues>,
  onChange: jest.fn((v: DateTime<boolean> | string | null) => v)
};

describe.skip('forms/src/common/DatePickerFormWrapper', () => {
  it('should call onClick handler', () => {
    const onClick = jest.fn();
    const label = 'test';
    const hint = 'hint';
    const error = '';
    const { container } = render(
      <DatePickerFormWrapper
        {...defaultProps}
        onClick={onClick}
        label={label}
        hint={hint}
        error={error}
      />
    );
    if (container && container.firstChild) {
      fireEvent.click(container.firstChild);
    }
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('should show error text', async () => {
    const onChange = jest.fn();
    const label = 'test';
    const hint = 'hint';
    const error = 'error';
    const { container } = render(
      <DatePickerFormWrapper
        {...defaultProps}
        name=""
        onChange={onChange}
        label={label}
        hint={hint}
        error={error}
        datePickerWrapperClassName="test"
      />
    );
    const errorNode = await screen.queryAllByText(error);
    const datePickerNode = await container.querySelector('.test');
    if (datePickerNode) {
      fireEvent.change(datePickerNode, { target: { value: 't' } });
    }
    if (container && container.firstChild) {
      fireEvent.click(container.firstChild);
    }
    expect(errorNode).not.toBe(null);
    expect(onChange).toHaveBeenCalledTimes(1);
  });
});
