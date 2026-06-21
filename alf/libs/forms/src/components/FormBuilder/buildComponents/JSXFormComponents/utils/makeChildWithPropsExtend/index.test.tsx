import React, { ReactElement } from 'react';
import { render } from '@testing-library/react';
import makeChildWithPropsExtend from '.';

const EXTENDED_PROP_KEY = 'data-type';

type ExtendedInputProps = {
  [EXTENDED_PROP_KEY]: unknown;
};

type ExtendedInput = ReactElement<ExtendedInputProps>;

describe('makeChildWithPropsExtend', () => {
  const predicate = (element: ReactElement) => element.type === 'button';
  const getProps = (element: ReactElement) => ({
    [EXTENDED_PROP_KEY]: element.type
  });

  const childWithPropsExtend = makeChildWithPropsExtend(predicate, getProps);

  it('should extend matching top-level element with props', () => {
    const input = <button />;
    const extendedInput = childWithPropsExtend(input) as ExtendedInput;
    const result = extendedInput.props[EXTENDED_PROP_KEY];
    const expected = 'button';

    expect(result).toBe(expected);
  });

  it('should not modify elements that do not match predicate', () => {
    const input = <div />;
    const extendedInput = childWithPropsExtend(input) as ExtendedInput;
    const result = extendedInput.props[EXTENDED_PROP_KEY];

    expect(result).toBeUndefined();
  });

  it('should recursively extend matching nested children', () => {
    const input = (
      <div>
        <p>Paragraph</p>
        <button>Nested button</button>
      </div>
    );
    const extendedInput = childWithPropsExtend(input);
    const { getByText } = render(extendedInput as ExtendedInput);
    const button = getByText('Nested button');
    const result = button.getAttribute(EXTENDED_PROP_KEY);
    const expected = 'button';

    expect(result).toBe(expected);
  });

  it('should handle null or undefined children gracefully', () => {
    const input = null;
    const result = childWithPropsExtend(input);

    expect(result).toBeNull();
  });

  it('should work with fragment and mixed children', () => {
    const input = (
      <>
        Text node
        <button>Click</button>
        <span>Span</span>
      </>
    );

    const extendedInput = childWithPropsExtend(input) as ReactElement;
    const { getByText } = render(<>{extendedInput}</>);
    const result = getByText('Click').getAttribute(EXTENDED_PROP_KEY);
    const expected = 'button';

    expect(result).toBe(expected);
  });
});
