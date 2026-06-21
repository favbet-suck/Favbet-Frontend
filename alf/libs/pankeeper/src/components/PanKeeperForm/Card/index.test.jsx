import { useContext } from 'react';
import { render } from '@testing-library/react';
import Card from './index';

jest.mock('@namespace/common', () => ({
  lazyComponent: jest.fn()
}));

jest.mock('@alf/uikit', () => ({
  AlertNotification: (props) =>
    global.mockComponent('AlertNotification')(props),
  AText: (props) => global.mockComponent('AText')(props),
  Box: (props) => global.mockComponent('Box')(props),
  TextCopy: (props) => global.mockComponent('TextCopy')(props)
}));

jest.mock('@namespace/forms', () => ({
  FormBuilder: ({ children, ...props }) => <div {...props}>{children}</div>
}));

jest.mock('react-hook-form', () => ({
  useFormContext: jest.fn(() => ({
    watch: jest.fn(),
    formState: {},
    getValues: jest.fn(),
    clearErrors: jest.fn()
  }))
}));

jest.mock('../../../constants', () => ({
  CARD_INFO: {},
  PAN_KEEPER_TYPES: {},
  PAN_STATUS_BLOCKED: [],
  PAN_STATUS: {},
  PAN_TYPE: {}
}));

jest.mock('@namespace/cms', () => ({
  SiteSettingsContext: 'SiteSettingsContext'
}));

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useContext: jest.fn()
}));

describe('@pankeeper/src/components/PanKeeperForm/Card', () => {
  beforeEach(() => {
    useContext.mockImplementation((context) => {
      if (context === 'SiteSettingsContext') {
        return [{}];
      }
      return [];
    });
  });

  it('Card render', () => {
    const saveDescriptionMock = jest.fn();
    const setLocalErrorMock = jest.fn();
    const setIsCardInputReadyMock = jest.fn();
    const setEditCardMock = jest.fn();
    const { container } = render(
      <Card
        saveDescription={saveDescriptionMock}
        setLocalError={setLocalErrorMock}
        setIsCardInputReady={setIsCardInputReadyMock}
        setEditCard={setEditCardMock}
      />
    );
    expect(container).toMatchSnapshot();
  });
});
