import { fireEvent, render } from '@testing-library/react';
import { MockedComponentProps } from '../../../../../../types/mockedComponentProps';
import DeleteForm from './index';

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn().mockReturnValue({
    t: jest.fn((value) => value)
  })
}));

jest.mock('@alf/uikit', () => ({
  AText: (props: MockedComponentProps) => global.mockComponent('AText')(props),
  Box: (props: MockedComponentProps) => {
    const { children } = props;
    return <div {...props}>{children}</div>;
  },
  Button: (props: MockedComponentProps) => {
    const { children } = props;
    return <div {...props}>{children}</div>;
  }
}));

describe('@payments-sw/src/components/Deposit/PaymentForms/BC/components/DeleteForm', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should render DeleteForm', () => {
    const handleSubmitMock = jest.fn();
    const { container } = render(
      <DeleteForm handleSubmit={handleSubmitMock} />
    );
    expect(container).toMatchSnapshot();
  });

  it('should call handleSubmit callback', () => {
    const handleSubmitMock = jest.fn();
    const { getByText } = render(
      <DeleteForm handleSubmit={handleSubmitMock} />
    );
    const targetNode = getByText('web.pankeeper.yes');
    fireEvent.click(targetNode);

    expect(handleSubmitMock).toHaveBeenCalled();
  });

  it('should call hideModal callback', () => {
    const handleSubmitMock = jest.fn();
    const hideModalMock = jest.fn();
    const { getByText } = render(
      <DeleteForm handleSubmit={handleSubmitMock} hideModal={hideModalMock} />
    );
    const targetNode = getByText('web.pankeeper.cancel');
    fireEvent.click(targetNode);

    expect(hideModalMock).toHaveBeenCalled();
  });
});
