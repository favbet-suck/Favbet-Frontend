import { render } from '@testing-library/react';
import { OutcomeButton } from './index';

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn().mockReturnValue({ t: jest.fn((value) => value) }),
  LocalizedLink: ({ children }) => children
}));

jest.mock('@namespace/themes', () => ({
  useGetThemeIcons: jest.fn(),
  COLOR_SCHEME: 'primary',
  ELEMENT_NAMES: {
    ALERT_NOTIFICATION: 'AlertNotification'
  },
  // eslint-disable-next-line no-unused-vars
  getPartnerComponent: jest.fn((Component, _componentName) => Component)
}));

jest.mock('@namespace/common', () => ({
  lazyComponent: jest.fn()
}));

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useContext: jest.fn(() => []),
  useState: jest.fn(() => [false, () => true]),
  useCallback: jest.fn((val) => val)
}));

jest.mock('@namespace/icons2', () => ({
  Icon: (props) => global.mockComponent('Icon')(props)
}));

describe('@alf-uikit/src/components/OutcomeButton', () => {
  it('should render OutcomeButton with default params', () => {
    const { container } = render(
      <OutcomeButton
        name="test"
        eventId={41}
        isShowOutcome={true}
        outcomeChange="someChange"
      />
    );
    expect(container).toMatchSnapshot();
  });

  it('should render OutcomeButton with isShowOutcome false', () => {
    const { container } = render(
      <OutcomeButton name="test" isShowOutcome={false} />
    );
    expect(container).toMatchSnapshot();
  });

  it('should render OutcomeButton with additional params', () => {
    const { container } = render(
      <OutcomeButton
        isDisabled={true}
        isSelected={true}
        outcomeChange="changeType"
        isDesktopDevice={true}
      />
    );
    expect(container).toMatchSnapshot();
  });
});
