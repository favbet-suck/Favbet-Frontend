import { render } from '@testing-library/react';
import { set } from 'lodash-es';
import { useOtherSettings } from '@namespace/cms';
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
  useI18n: jest.fn().mockReturnValue({ t: jest.fn() })
}));

jest.mock('@namespace/forms', () => ({
  FORM_COMPONENTS_TYPES: {},
  FORM_VALIDATION_TYPES: {},
  useFormMethods: jest.fn(() => ({
    watch: jest.fn()
  })),
  FormBuilder: ({ components }) => (
    <div>
      {components.map((i) => (
        <span key={i.type} data-testid={i.name} />
      ))}
    </div>
  )
}));

jest.mock('@alf/uikit', () => ({
  Box: ({ children }) => <div>{children}</div>
}));

jest.mock('../../../../common/FormHeader', () => () => null);

describe('libs/responsible-gambling/SelfExclusion/Form', () => {
  it('should have a reason-select when "hideSelfExclusionReason" is true', () => {
    const { getByTestId } = render(<Form />);
    const result = getByTestId('reason');

    expect(result).toBeInTheDocument();
  });

  it('should not have a reason-select when "hideSelfExclusionReason" is false', () => {
    useOtherSettings.mockImplementationOnce(() =>
      set({}, 'userSettings.hideSelfExclusionReason', true)
    );

    const { queryByTestId } = render(<Form />);
    const result = queryByTestId('reason');

    expect(result).not.toBeInTheDocument();
  });
});
