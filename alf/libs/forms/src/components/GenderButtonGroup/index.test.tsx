import { fireEvent, render } from '@testing-library/react';
import useOnChangeValidate from '../../hooks/useOnChangeValidate';
import GenderButtonGroup from './index';

jest.mock('../../hooks/useOnChangeValidate', () => ({
  __esModule: true,
  default: jest.fn()
}));

jest.mock('@alf/uikit', () => ({
  Button: ({ children, ...props }: { children: React.ReactNode }) => (
    <button {...props}>{children}</button>
  ),
  Box: ({ children, ...props }: { children: React.ReactNode }) => (
    <div {...props}>{children}</div>
  )
}));

jest.mock('../../utils/getFormError', () => jest.fn(() => ''));

jest.mock('react-hook-form', () => ({
  useFormContext: jest.fn(() => ({
    watch: jest.fn((data) => data),
    register: jest.fn(),
    formState: {
      errors: []
    },
    setValue: jest.fn()
  }))
}));

jest.mock('@namespace/icons2', () => ({
  Icon: ({ ...props }) => global.mockComponent('Icon')(props)
}));

jest.mock('../../common/Control', () => ({
  __esModule: true,
  default: ({ children, ...props }: { children: React.ReactNode }) => (
    <div {...props}>{children}</div>
  )
}));

describe('forms/src/components/GenderButtonGroup', () => {
  it('should render without props', () => {
    const { container } = render(<GenderButtonGroup name="" />);
    expect(useOnChangeValidate).toHaveBeenCalledTimes(1);
    expect(container).toMatchSnapshot();
  });

  it('should render with elements', () => {
    const elements = [
      {
        label: 'register.steps.personalInfo.man',
        value: 'mr',
        iconName: 'icons/general/item/men'
      },
      {
        label: 'register.steps.personalInfo.woman',
        value: 'ms',
        iconName: 'icons/general/item/woman'
      }
    ];
    const { container } = render(
      <GenderButtonGroup name="mr" elements={elements} />
    );
    const element = container.querySelector('.active') as Element;
    fireEvent.click(element);
    expect(container).toMatchSnapshot();
  });
});
