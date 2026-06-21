import { render } from '@testing-library/react';
import { AText } from '@alf/uikit';
import { useDeviceStore } from '@namespace/device';
import { DateColumn } from './index';

jest.mock('@alf/uikit', () => ({
  AText: jest.fn(({ children }) => <div>{children}</div>)
}));

jest.mock('@namespace/device', () => ({
  useDeviceStore: jest.fn()
}));

jest.mock('@namespace/i18n', () => ({
  useI18n: () => ({
    f: {
      getDateTime: jest.fn(() => ({
        toFormat: jest.fn(() => '07/10/2024 | 10:35')
      }))
    }
  }),
  DATE_FORMATS_TYPES: {
    DEPOSIT_HISTORY_DATE_TIME: 'DD/MM/YYYY HH:mm'
  }
}));

describe('DateColumn', () => {
  const dt = '2024-10-07T07:35:51.414324Z';

  it('should render formatted date for desktop devices', () => {
    useDeviceStore.mockReturnValue({
      isDesktop: true
    });
    render(<DateColumn dt={dt} />);

    expect(AText).toHaveBeenCalledWith(
      { children: '07/10/2024 | 10:35', size: 'm' },
      undefined
    );
  });

  it('should render formatted date for mobile devices', () => {
    useDeviceStore.mockReturnValue({
      isDesktop: false
    });

    render(<DateColumn dt={dt} />);

    expect(AText).toHaveBeenCalledWith(
      { children: '07/10/2024 | 10:35', size: 's' },
      undefined
    );
  });

  it('should render empty string when dt is not provided', () => {
    const { container } = render(<DateColumn dt={null} />);
    useDeviceStore.mockReturnValue({
      isDesktop: true
    });
    expect(container).toHaveTextContent('');
  });
});
