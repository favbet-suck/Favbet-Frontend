import type { ReactNode } from 'react';
import { render } from '@testing-library/react';
import { useOtherSettings } from '@namespace/cms';
import { PERIODS } from '../../../../constants';
import { Form } from './index';

jest.mock('react', () => ({
  ...jest.requireActual('react')
}));

jest.mock('@namespace/device', () => ({
  useDeviceStore: jest.fn(() => ({
    isMobile: false
  }))
}));

jest.mock('@namespace/cms', () => ({
  useOtherSettings: jest.fn(() => ({
    userSettings: { hideSelfExclusionReason: false }
  }))
}));

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn(() => ({
    t: (key: string) => key
  }))
}));

jest.mock('@namespace/forms', () => ({
  FORM_COMPONENTS_TYPES: {},
  FORM_VALIDATION_TYPES: {},
  useFormMethods: jest.fn(() => ({
    watch: jest.fn()
  })),
  FormBuilder: ({ children }: { children: ReactNode }) => <div>{children}</div>,
  SelectField: () => <div data-testid="reason" />,
  RadioGroup: () => null,
  CheckboxField: () => null,
  SubmitButton: () => null
}));

jest.mock('@alf/uikit', () => ({
  Box: ({ children }: { children: ReactNode }) => <div>{children}</div>
}));

jest.mock('../../../../common/FormHeader', () => () => null);

describe('libs/responsible-gambling/SelfExclusion/Form', () => {
  const defaultProps = {
    onSubmit: jest.fn(),
    data: {},
    isFormDisabled: false,
    isEditable: true,
    periods: [PERIODS.DAY, PERIODS.WEEK, PERIODS.MONTH]
  };

  it('should have a reason-select when "hideSelfExclusionReason" is false', () => {
    const { getByTestId } = render(<Form {...defaultProps} />);
    const result = getByTestId('reason');

    expect(result).toBeInTheDocument();
  });

  it('should not have a reason-select when "hideSelfExclusionReason" is true', () => {
    useOtherSettings.mockImplementationOnce(() => ({
      userSettings: { hideSelfExclusionReason: true }
    }));

    const { queryByTestId } = render(<Form {...defaultProps} />);
    const result = queryByTestId('reason');

    expect(result).not.toBeInTheDocument();
  });
});
