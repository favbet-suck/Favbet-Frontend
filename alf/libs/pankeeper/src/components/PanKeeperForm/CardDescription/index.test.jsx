import { fireEvent, render } from '@testing-library/react';
import CardDescription from './index';

jest.mock('@alf/uikit', () => ({
  Button: (props) =>
    global.mockComponent('Button')({ ...props, role: 'button' }),
  Box: ({ children, ...props }) => <div {...props}>{children}</div>
}));

jest.mock('@namespace/icons2', () => ({
  Icon: (props) => global.mockComponent('Icon')(props)
}));

jest.mock('@alf/validators', () => ({
  createValidationRules: jest.fn()
}));

jest.mock('@namespace/forms', () => ({
  formBuilderValidationMap: {},
  FORM_VALIDATION_TYPES: {},
  InputField: ({ children, ...props }) => <div {...props}>{children}</div>
}));

jest.mock('react-hook-form', () => ({
  useFormContext: jest.fn(() => ({
    control: null,
    formState: {
      errors: []
    },
    getValues: jest.fn().mockReturnValue({})
  }))
}));

jest.mock('../../../constants', () => ({
  CARD_INFO: {}
}));

describe('@pankeeper/src/components/PanKeeperForm/CardDescription', () => {
  it('CardDescription: should be rendered', () => {
    const { container } = render(<CardDescription />);
    expect(container).toMatchSnapshot();
  });

  it('CardDescription should render "save" button', () => {
    const saveDescription = jest.fn();
    const activeCard = { cardHash: 'cardHash', description: 'description' };
    const { container, getByRole } = render(
      <CardDescription
        activeCard={activeCard}
        saveDescription={saveDescription}
      />
    );
    const buttonNode = getByRole('button');
    fireEvent.click(buttonNode);
    expect(saveDescription).toHaveBeenCalledTimes(1);
    expect(container).toMatchSnapshot();
  });
});
