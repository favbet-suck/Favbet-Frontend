import { render } from '@testing-library/react';
import { ActionButton } from './index';

jest.mock('@alf/uikit', () => ({
  Button: ({ children, ...props }) => <button {...props}>{children}</button>
}));

describe('libs/bonuses/common/ActionButton', () => {
  test('Button is disabled when `isActivation=true`', () => {
    const { getByRole } = render(<ActionButton isActivation={true} />);
    expect(getByRole('button')).toBeDisabled();
  });

  test('Button is disabled when `isRequestProcessing=true`', () => {
    const { getByRole } = render(<ActionButton isRequestProcessing={true} />);
    expect(getByRole('button')).toBeDisabled();
  });

  test('Button is active by default', () => {
    const { getByRole } = render(<ActionButton />);
    expect(getByRole('button')).not.toBeDisabled();
  });

  test('Button receives `actionType` from `defaultActionTypes` if not provided manually', () => {
    const { getByRole } = render(<ActionButton status="completed" />);
    expect(getByRole('button')).toHaveAttribute('actiontype', 'color3');
  });

  test('Provided `actionType` overrides value from `defaultActionTypes`', () => {
    const { getByRole } = render(
      <ActionButton status="completed" actionType="customColor" />
    );
    expect(getByRole('button')).toHaveAttribute('actionType', 'customColor');
  });
});
