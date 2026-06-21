import { fireEvent, render } from '@testing-library/react';
import { usePanKeeper } from '../../hooks/usePanKeeper';
import PanKeeperForm from './index';

jest.mock('@alf/uikit', () => ({
  AlertNotification: (props) =>
    global.mockComponent('AlertNotification')({
      ...props,
      className: 'errorNotification'
    }),
  Button: (props) =>
    global.mockComponent('Button')({ ...props, role: 'button' }),
  Box: ({ children, ...props }) => <div {...props}>{children}</div>,
  Overlay: ({ children, ...props }) => <div {...props}>{children}</div>,
  AText: ({ children, ...props }) => <div {...props}>{children}</div>
}));

jest.mock('@namespace/common', () => ({
  CommonLoader: (props) =>
    global.mockComponent('CommonLoader')({
      ...props,
      className: 'commonLoader'
    }),
  lazyComponent: jest.fn()
}));

jest.mock('@namespace/icons2', () => ({
  Icon: (props) => global.mockComponent('Icon')(props)
}));

jest.mock('@namespace/helpers', () => ({
  getCookie: jest.fn().mockReturnValue(''),
  COOKIES_KEYS: {},
  getSessionStorageValue: jest.fn()
}));

jest.mock('./Card', () => ({
  __esModule: true,
  default: (props) => <div {...props} />
}));

jest.mock('./CardSelect', () => ({
  __esModule: true,
  default: (props) => <div {...props} />
}));

jest.mock('../../hooks/usePanKeeper', () => ({
  usePanKeeper: jest.fn()
}));

jest.mock('@namespace/user', () => ({}));

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useContext: jest.fn()
}));

describe('@pankeeper/src/components/PanKeeperForm', () => {
  const setInstance = jest.fn();
  const setPanKeeperTypeMock = jest.fn();
  const pankeeperMock = {
    getCardHash: jest.fn(),
    isLoading: false,
    isCardInputReady: true,
    setIsCardInputReady: jest.fn(),
    panKeeperType: '',
    setPanKeeperType: setPanKeeperTypeMock,
    cardsList: [],
    activeCard: { cardHash: 'cardHash' },
    setActiveCard: jest.fn(),
    setEditCard: jest.fn(),
    saveDescription: jest.fn(),
    deleteCard: jest.fn(),
    globalError: '',
    localError: '',
    setLocalError: jest.fn()
  };

  it('PanKeeperForm render', () => {
    usePanKeeper.mockReturnValue(pankeeperMock);
    const { container } = render(<PanKeeperForm setInstance={setInstance} />);
    expect(container).toMatchSnapshot();
  });

  it('PanKeeperForm: should render CommonLoader', () => {
    usePanKeeper.mockReturnValue({
      ...pankeeperMock,
      isLoading: true
    });
    const { container } = render(<PanKeeperForm setInstance={setInstance} />);
    const loaderNode = container.querySelector('.commonLoader');
    expect(loaderNode).toBeTruthy();
    expect(container).toMatchSnapshot();
  });

  it('PanKeeperForm: should render Error notification component', () => {
    const globalError = 'globalErrorMsg';
    usePanKeeper.mockReturnValue({
      ...pankeeperMock,
      globalError
    });
    const { container } = render(<PanKeeperForm setInstance={setInstance} />);
    const notificationNode = container.querySelector('.errorNotification');
    expect(notificationNode).toBeTruthy();
    expect(container).toMatchSnapshot();
  });

  it('PanKeeperForm: should render "add card" button', () => {
    usePanKeeper.mockReturnValue(pankeeperMock);
    const { getByText } = render(<PanKeeperForm setInstance={setInstance} />);
    const buttonNode = getByText('panKeeper.button.addCard');
    fireEvent.click(buttonNode);
    expect(setPanKeeperTypeMock).toHaveBeenCalledTimes(1);
    expect(buttonNode).toBeTruthy();
  });

  it('PanKeeperForm: should render "cancel card" button', () => {
    usePanKeeper.mockReturnValue({
      ...pankeeperMock,
      cardsList: [{}],
      panKeeperType: 'add'
    });
    const { getByText } = render(<PanKeeperForm setInstance={setInstance} />);
    const buttonNode = getByText('panKeeper.button.cancel');
    fireEvent.click(buttonNode);
    expect(setPanKeeperTypeMock).toHaveBeenCalledTimes(1);
    expect(buttonNode).toBeTruthy();
  });
});
