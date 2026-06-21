import { makeHandleChange } from '.';

describe('libs/forms/src/components/AmountInputField/utils/makeHandleChange', () => {
  const mockFormatAmount = jest.fn((v) => v);
  const mockFormatInputToInteger = jest.fn((v) => v);
  const mockOnChange = jest.fn();
  const mockCustomHandleChange = jest.fn((v) => v);

  const makeHandler = (props = {}) =>
    makeHandleChange({
      truncateAfterAmount: 999,
      formatAmount: mockFormatAmount,
      formatRules: { allowNull: false },
      onlyIntegers: true,
      formatInputToInteger: mockFormatInputToInteger,
      onChange: mockOnChange,
      customHandleChange: mockCustomHandleChange,
      ...props
    });

  const createEvent = (value: string): React.ChangeEvent<HTMLInputElement> =>
    ({
      target: { value }
    }) as unknown as React.ChangeEvent<HTMLInputElement>;

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should modify if value is out of range', () => {
    const handler = makeHandler();
    const event = createEvent('1000');

    handler(event);

    const expected = createEvent('100');

    expect(mockOnChange).toHaveBeenCalledWith(expected);
  });

  it('should not modify if value is within of range', () => {
    const handler = makeHandler();
    const event = createEvent('1');

    handler(event);

    const expected = createEvent('1');

    expect(mockOnChange).toHaveBeenCalledWith(expected);
  });

  it('should call formatAmount with right props on "allowNull" true', () => {
    const handler = makeHandler({
      formatRules: { allowNull: true }
    });
    const event = createEvent('1');

    handler(event);

    expect(mockFormatAmount).toHaveBeenCalledWith('1', { allowNull: true });
  });

  it('should call formatAmount with right props on "allowNull" false', () => {
    const handler = makeHandler({
      formatRules: { allowNull: false }
    });
    const event = createEvent('1');

    handler(event);

    expect(mockFormatAmount).toHaveBeenCalledWith('1', { allowNull: false });
  });
});
