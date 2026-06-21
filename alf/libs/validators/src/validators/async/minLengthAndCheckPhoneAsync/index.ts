import minLengthAndCheckPhone from './minLengthAndCheckPhone';

export const minLengthAndCheckPhoneAsync =
  (data: {
    length: number;
    message: string;
    mapper?: (v: unknown) => string;
  }) =>
  (value: unknown) => {
    const {
      length,
      message = 'validators.minLengthValidator',
      mapper = (v: unknown) => String(v ?? '')
    } = data;
    return minLengthAndCheckPhone({
      length,
      message,
      value: mapper(value)
    });
  };
