import { render } from '@testing-library/react';
import { noop } from 'lodash-es';
import { PaymentFormTypeRadio } from './index';

jest.mock('../../constants', () => ({
  PAYMENT_FORM_VIEW_TYPES: {},
  TAB_VIEW_TYPES: {}
}));

jest.mock('@alf/uikit', () => ({
  Box: (props: unknown) => global.mockComponent('Box')(props),
  Button: (props: unknown) => global.mockComponent('Button')(props)
}));

jest.mock('@namespace/icons2', () => ({
  Icon: (props: unknown) => global.mockComponent('Icon')(props)
}));

describe('payments-sw/src/common/PaymentFormTypeRadio', () => {
  it('should render without props', () => {
    const { container } = render(
      <PaymentFormTypeRadio formView="" setFormView={noop} />
    );
    expect(container).toMatchSnapshot();
  });

  it('should render with props', () => {
    const onClick = jest.fn();
    const { container } = render(
      <PaymentFormTypeRadio formView="cards" setFormView={onClick} />
    );
    const [buttonNode1, buttonNode2] = Array.from(
      container.querySelectorAll('.formTypeSelectorButton')
    ) as HTMLElement[];
    buttonNode1.click();
    buttonNode2.click();
    expect(onClick).toHaveBeenCalledTimes(2);
    expect(container).toMatchSnapshot();
  });

  it('should handle data roles', () => {
    const { container } = render(
      <PaymentFormTypeRadio
        formView=""
        setFormView={noop}
        primaryBtnDataRole="primary-btn-data-role"
        secondaryBtnDataRole="secondary-btn-data-role"
      />
    );

    expect(container).toMatchSnapshot();
  });
});
