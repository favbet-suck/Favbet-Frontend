import { handleAmountChange } from '.';

describe('handleAmountChange', () => {
  let mockEvent;
  const expected = {
    truncatedPeriod: '123.12345678',
    truncatedComma: '123,12345678',
    withinLimit: '123.1234',
    noFraction: '123',
    mixedDelimiter: '123,456'
  };

  beforeEach(() => {
    mockEvent = {
      target: {
        value: ''
      }
    };
  });

  it('should return the event if the value ends with a period', () => {
    mockEvent.target.value = '123.';
    const result = handleAmountChange(mockEvent);
    expect(result).toBe(mockEvent);
  });

  it('should return the event if the value ends with a comma', () => {
    mockEvent.target.value = '123,';
    const result = handleAmountChange(mockEvent);
    expect(result).toBe(mockEvent);
  });

  it('should return the event if the value is not a valid number', () => {
    mockEvent.target.value = 'invalid';
    const result = handleAmountChange(mockEvent);
    expect(result).toBe(mockEvent);
  });

  it('should truncate the fraction part to the length limit', () => {
    mockEvent.target.value = '123.123456789';
    handleAmountChange(mockEvent);
    expect(mockEvent.target.value).toBe(expected.truncatedPeriod);
  });

  it('should truncate the fraction part when using a comma as a delimiter', () => {
    mockEvent.target.value = '123,123456789';
    handleAmountChange(mockEvent);
    expect(mockEvent.target.value).toBe(expected.truncatedComma);
  });

  it('should not modify the value if it is within the length limit', () => {
    mockEvent.target.value = '123.1234';
    handleAmountChange(mockEvent);
    expect(mockEvent.target.value).toBe(expected.withinLimit);
  });

  it('should not modify the value if it does not contain a fraction part', () => {
    mockEvent.target.value = '123';
    handleAmountChange(mockEvent);
    expect(mockEvent.target.value).toBe(expected.noFraction);
  });

  it('should handle mixed delimiters and normalize them to a period', () => {
    mockEvent.target.value = '123,456';
    handleAmountChange(mockEvent);
    expect(mockEvent.target.value).toBe(expected.mixedDelimiter);
  });
});
