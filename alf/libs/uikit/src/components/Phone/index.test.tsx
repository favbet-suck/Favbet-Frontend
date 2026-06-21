import { fireEvent, render } from '@testing-library/react';
import { Phone } from './index';
import { PhoneValue } from './types';

describe('@alf-uikit/src/components/Phone', () => {
  it('does not call onChange when input is empty', () => {
    const handleChange = jest.fn();
    const initialValue: PhoneValue = {
      code: '385',
      number: '',
      isoCode: 'HR'
    };

    const { container } = render(
      <Phone
        value={initialValue}
        onChange={handleChange}
        preventOnChangeValidating={true}
      />
    );

    const input = container.querySelector('.inputNumber') as HTMLInputElement;
    fireEvent.change(input, { target: { value: '' } });

    expect(handleChange).not.toHaveBeenCalled();
  });
});
