import { fireEvent, render } from '@testing-library/react';
import { getSessionStorageValue, POPUP_TYPES } from '@namespace/helpers';
import Header from '.';

const home = '/';
const mandatoryLimit = '/mandatory-limit';
let mockAddSearchParams;

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useContext: jest.fn()
}));

jest.mock('@namespace/cms', () => ({
  useGeneralRoutes: () => ({ home, mandatoryLimit })
}));

jest.mock('@namespace/router', () => {
  mockAddSearchParams = jest.fn();

  return {
    useHistory: jest.fn(() => ({ push: jest.fn(), goBack: jest.fn() })),
    useAddSearchParams: jest.fn().mockReturnValue(mockAddSearchParams)
  };
});

jest.mock('@namespace/chats', () => ({
  useOpenChat: jest.fn().mockReturnValue({
    openChat: jest.fn()
  }),
  useSupport: jest.fn(() => ({}))
}));

jest.mock('@namespace/icons2', () => ({
  Icon: ({ children, ...props }) => (
    <div data-testid="arrow-back" {...props}>
      {children}
    </div>
  )
}));

jest.mock('@namespace/helpers', () => ({
  ...jest.requireActual('@namespace/helpers'),
  getSessionStorageValue: jest.fn(),
  SESSION_STORAGE_KEYS: {
    PREV_PATHNAME: 'PREV_PATHNAME'
  },
  POPUP_TYPES: {
    PROFILE_MENU: 'profile-menu'
  }
}));

describe('Header', () => {
  it('should not render arrow back icon if showArrowBack is false', () => {
    const { queryByTestId } = render(<Header showArrowBack={false} />);

    const arrowBackIcon = queryByTestId('arrow-back');

    expect(arrowBackIcon).not.toBeInTheDocument();
  });

  it('should render arrow back icon if showArrowBack is true', () => {
    const { getByTestId } = render(<Header showArrowBack={true} />);

    const arrowBackIcon = getByTestId('arrow-back');

    expect(arrowBackIcon).toBeInTheDocument();
  });

  it('after click on arrow back if previous page is mandatoryLimit should show profile menu popup', () => {
    getSessionStorageValue.mockReturnValueOnce(mandatoryLimit);

    const { getByTestId } = render(<Header showArrowBack={true} />);

    const arrowBackIcon = getByTestId('arrow-back');
    fireEvent.click(arrowBackIcon);

    expect(mockAddSearchParams).toHaveBeenCalledWith(
      { popup: POPUP_TYPES.PROFILE_MENU },
      null,
      true
    );
  });

  it('after click on arrow back if previous page is not mandatoryLimit should not show profile menu popup', () => {
    getSessionStorageValue.mockReturnValueOnce(home);

    const { getByTestId } = render(<Header showArrowBack={true} />);

    const arrowBackIcon = getByTestId('arrow-back');
    fireEvent.click(arrowBackIcon);

    expect(mockAddSearchParams).not.toHaveBeenCalled();
  });
});
