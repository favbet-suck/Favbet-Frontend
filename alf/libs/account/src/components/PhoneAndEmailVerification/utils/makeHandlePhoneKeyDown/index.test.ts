import { makeHandlePhoneKeyDown } from '.';

describe('libs/account/src/components/PhoneAndEmailVerification/utils/makeHandlePhoneKeyDown', () => {
  it('should call preventDefault if backspace would delete phone code', () => {
    const preventDefault = jest.fn();
    const input = document.createElement('input');
    input.value = '12345';

    const event = {
      key: 'Backspace',
      target: input,
      preventDefault
    } as unknown as KeyboardEvent;

    const result = makeHandlePhoneKeyDown({
      preventCodeChange: true,
      currentPhoneCode: '12345'
    });

    result(event);

    expect(preventDefault).toHaveBeenCalledTimes(1);
  });

  it('should not call preventDefault if key is not Backspace', () => {
    const preventDefault = jest.fn();
    const input = document.createElement('input');
    input.value = '12345';

    const event = {
      key: 'Enter',
      target: input,
      preventDefault
    } as unknown as KeyboardEvent;

    const result = makeHandlePhoneKeyDown({
      preventCodeChange: true,
      currentPhoneCode: '12345'
    });

    result(event);

    expect(preventDefault).not.toHaveBeenCalled();
  });

  it('should not call preventDefault if preventCodeChange is false', () => {
    const preventDefault = jest.fn();
    const input = document.createElement('input');
    input.value = '12345';

    const event = {
      key: 'Backspace',
      target: input,
      preventDefault
    } as unknown as KeyboardEvent;

    const result = makeHandlePhoneKeyDown({
      preventCodeChange: false,
      currentPhoneCode: '12345'
    });

    result(event);

    expect(preventDefault).not.toHaveBeenCalled();
  });

  it('should not call preventDefault if currentPhoneCode does not match input value', () => {
    const preventDefault = jest.fn();
    const input = document.createElement('input');
    input.value = '67890';

    const event = {
      key: 'Backspace',
      target: input,
      preventDefault
    } as unknown as KeyboardEvent;

    const result = makeHandlePhoneKeyDown({
      preventCodeChange: true,
      currentPhoneCode: '12345'
    });

    result(event);

    expect(preventDefault).not.toHaveBeenCalled();
  });
});
