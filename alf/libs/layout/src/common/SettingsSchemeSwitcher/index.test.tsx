import React from 'react';
import { fireEvent, render } from '@testing-library/react';
import { COLOR_SCHEME_AUTO, COLOR_SCHEME_DARK } from '@namespace/helpers';
import { useColorScheme } from '@namespace/themes';
import SettingsSchemeSwitcher from './index';

const mockSetColorScheme = jest.fn();

jest.mock('@alf/uikit', () => ({
  Box: ({
    children,
    ...props
  }: React.PropsWithChildren<React.HTMLAttributes<HTMLDivElement>>) => (
    <div {...props}>{children}</div>
  ),
  AText: ({
    children,
    ...props
  }: React.PropsWithChildren<React.HTMLAttributes<HTMLSpanElement>>) => (
    <span {...props}>{children}</span>
  )
}));

jest.mock('@namespace/icons2', () => ({
  Icon: jest
    .fn()
    .mockImplementation(({ name, color }: { name: string; color: string }) => (
      <div data-icon={name} data-color={color}>
        Icon
      </div>
    ))
}));

jest.mock('@namespace/i18n', () => ({
  useI18n: () => ({
    t: (key: string) => key
  })
}));

jest.mock('@namespace/device', () => ({
  useDeviceStore: () => ({ pageType: 'desktop' })
}));

jest.mock('@namespace/themes', () => ({
  useColorScheme: jest.fn()
}));

const mockUseColorScheme = useColorScheme as jest.Mock;

describe('SettingsSchemeSwitcher', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockUseColorScheme.mockReturnValue({
      colorScheme: { activeColorScheme: COLOR_SCHEME_AUTO },
      setColorScheme: mockSetColorScheme
    });
  });

  it('renders all theme options and highlights the active one via icon color', () => {
    const { container } = render(<SettingsSchemeSwitcher iconSize="m" />);

    const lightIcon = container.querySelector(
      '[data-icon="icons/general/color_scheme/light"]'
    );
    const autoIcon = container.querySelector(
      '[data-icon="icons/general/color_scheme/auto"]'
    );
    const darkIcon = container.querySelector(
      '[data-icon="icons/general/color_scheme/dark"]'
    );

    expect(lightIcon).toHaveAttribute('data-color', 'sc_txt_item_default');
    expect(autoIcon).toHaveAttribute('data-color', 'sc_txt_item_selected');
    expect(darkIcon).toHaveAttribute('data-color', 'sc_txt_item_default');
  });

  it('calls setColorScheme and updates active color when clicked', () => {
    const { container } = render(<SettingsSchemeSwitcher iconSize="s" />);

    const darkContainer = container.querySelector(
      '[data-role="settings-color-scheme-switcher-dark"]'
    );
    fireEvent.click(darkContainer!);

    expect(mockSetColorScheme).toHaveBeenCalledWith(COLOR_SCHEME_DARK);

    const darkIcon = container.querySelector(
      '[data-icon="icons/general/color_scheme/dark"]'
    );
    expect(darkIcon).toHaveAttribute('data-color', 'sc_txt_item_selected');
  });
});
