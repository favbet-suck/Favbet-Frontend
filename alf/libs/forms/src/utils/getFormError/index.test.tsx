import { FieldErrors } from 'react-hook-form';
import getFormError, { isMessageTemplate } from './index';

describe('getFormError', () => {
  const t = jest
    .fn()
    .mockImplementation((message: string, ...params: string[]) =>
      [message, params].join('')
    );

  const errors = {
    errField1: { error: true, message: 'err1' },
    errField2: [
      { error: true, message: 'err1' },
      { error: true, message: 'err2' }
    ],
    errField3: [{ error: true, type: 'required', message: 'err3' }],
    errField4: { error: true, message: 'error {1}' }
  } as unknown as FieldErrors;

  it('should return null', () => {
    const result = getFormError('fake', errors, t);
    expect(result).toBeNull();
  });

  it('should return simple error', () => {
    const result = getFormError('errField1', errors, t);
    expect(result).toEqual('err1');
  });

  it('should return multiple errors', () => {
    const result = getFormError('errField2', errors, t);
    expect(result).toEqual('err1err2');
  });

  it('should return error via type', () => {
    const result = getFormError('errField3', errors, t, 'required');
    expect(result).toEqual('err3');
  });

  it('should not find error via type', () => {
    const result = getFormError('errField3', errors, t, 'max');
    expect(result).toEqual(null);
  });

  it('should return parsed message template', () => {
    const result = getFormError('errField4', errors, t);
    expect(result).toEqual('error1');
  });

  it('should "isMessageTemplate" return false', () => {
    const result = isMessageTemplate();
    expect(result).toBe(false);
  });

  it('should "isMessageTemplate" return true', () => {
    const result = isMessageTemplate('{test}');
    expect(result).toBe(true);
  });

  it('should return react element if message is react element', () => {
    const message = <p>custom element</p>;
    const err: FieldErrors = {
      errField1: { message }
    };

    const result = getFormError('errField1', err, t);
    expect(result).toEqual(message);
  });

  it('should not call t function if message is react element', () => {
    t.mockClear();
    const message = <p>custom element</p>;
    const err: FieldErrors = {
      errField1: { message }
    };

    getFormError('errField1', err, t);
    expect(t).not.toHaveBeenCalled();
  });
});
