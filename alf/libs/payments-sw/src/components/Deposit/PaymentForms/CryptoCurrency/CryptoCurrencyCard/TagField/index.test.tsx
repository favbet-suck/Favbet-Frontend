import { ReactNode } from 'react';
import { render } from '@testing-library/react';
import { InputCopy } from '@alf/uikit';
import { Control } from '@namespace/forms';
import TagField from './index';

jest.mock('@namespace/forms', () => ({
  Control: jest.fn(({ children }: { children: ReactNode }) => (
    <div>{children}</div>
  ))
}));

jest.mock('@alf/uikit', () => ({
  InputCopy: jest.fn(({ children }: { children: ReactNode }) => (
    <div>{children}</div>
  ))
}));

describe('TagField', () => {
  const label = 'test label';
  const value = 'test value';
  const classNames = {
    testClassName: 'testClassName'
  };

  it('should render Control component with correct props', () => {
    render(<TagField label={label} value={value} classNames={classNames} />);

    expect(Control).toHaveBeenCalledWith(
      expect.objectContaining({
        label,
        classNames,
        children: expect.anything()
      }),
      undefined
    );
  });

  it('should render InputCopy component with correct props', () => {
    render(<TagField label={label} value={value} classNames={classNames} />);

    expect(InputCopy).toHaveBeenCalledWith(
      expect.objectContaining({
        tooltipText: 'input.copy.tooltip',
        value: 'test value'
      }),
      undefined
    );
  });
});
