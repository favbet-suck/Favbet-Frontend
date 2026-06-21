import { ChangeEvent } from 'react';
import { eventHandlerWrapper } from './index';

interface Option {
  title: string;
  value?: string | number;
}

describe('uikit/utils/eventHandlerWrapper', () => {
  const OPTION_VALUE = 'any_regular_option';
  const OPTION_AS_A_BTN_VALUE = 'An option as a button';
  const options: Option[] = [
    {
      title: OPTION_VALUE,
      value: OPTION_VALUE
    },
    {
      title: OPTION_AS_A_BTN_VALUE
    }
  ];

  const cb = jest.fn();

  it('eventHandlerWrapper should set value as cb parameter for regular option', () => {
    const eventMock = {
      target: { value: OPTION_VALUE }
    } as unknown as ChangeEvent<HTMLInputElement>;
    eventHandlerWrapper(cb, options)(eventMock);
    expect(cb).toHaveBeenCalledWith({ value: OPTION_VALUE });
  });

  it('eventHandlerWrapper shouldn`t set value as cb parameter in case of option as a button', () => {
    const eventMock = {
      target: { value: OPTION_AS_A_BTN_VALUE }
    } as unknown as ChangeEvent<HTMLInputElement>;
    eventHandlerWrapper(cb, options)(eventMock);
    expect(cb).toHaveBeenCalledWith({ value: null });
  });

  it('eventHandlerWrapper should work correctly if option.value and e.target.value have different types', () => {
    const stringifiedOptions: Option[] = [{ title: '111', value: '111' }];
    const eventMock = {
      target: { value: 111 }
    } as unknown as ChangeEvent<HTMLInputElement>;

    eventHandlerWrapper(cb, stringifiedOptions)(eventMock);
    expect(cb).toHaveBeenCalledWith({ value: 111 });
  });

  it('eventHandlerWrapper should work correctly if options list does not contain strings', () => {
    const numericOptions: Option[] = [
      { title: '1', value: 1 },
      { title: '2', value: 2 }
    ];
    const eventMock = {
      target: { value: '2' }
    } as unknown as ChangeEvent<HTMLInputElement>;

    eventHandlerWrapper(cb, numericOptions)(eventMock);
    expect(cb).toHaveBeenCalledWith({ value: '2' });
  });
});
