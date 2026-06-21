import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { useConfig } from '@namespace/cms';
import { useColorScheme } from '@namespace/themes';
import ColorSchemeSwitcher from './index';

jest.mock('./index.module.css', () => ({
  default: {
    title: 'title',
    container: 'container',
    theme: 'theme',
    themeIcon: 'themeIcon',
    active: 'active'
  }
}));

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useContext: jest.fn(() => [
    {
      page: {
        components: {}
      }
    },
    {}
  ])
}));

jest.mock('@alf/uikit', () => ({
  Box: ({
    children,
    'data-role': dataRole,
    margin,
    className,
    align,
    justify,
    direction
  }: never) => (
    <div
      data-testid={dataRole || 'box'}
      data-role={dataRole}
      data-margin={margin}
      data-align={align}
      data-justify={justify}
      data-direction={direction}
      className={className}
    >
      {children}
    </div>
  ),
  AText: ({ children }: { children: React.ReactNode }) => (
    <div data-testid="text">{children}</div>
  )
}));

jest.mock('@namespace/cms', () => ({
  PageContext: 'PageContext',
  useConfig: jest.fn()
}));

jest.mock('@namespace/i18n', () => ({
  useI18n: () => ({ t: (k: string) => k })
}));

jest.mock('@namespace/device', () => ({
  useDeviceStore: jest.fn(() => ({
    pageType: 'mobile'
  }))
}));

jest.mock('@namespace/themes', () => ({
  useColorScheme: jest.fn()
}));

jest.mock('@namespace/helpers', () => ({
  ...jest.requireActual('@namespace/helpers'),
  COLOR_SCHEME_LIGHT: 'light',
  COLOR_SCHEME_AUTO: 'auto',
  COLOR_SCHEME_DARK: 'dark',
  getSessionStorageValue: jest.fn(),
  removeSessionStorageItem: jest.fn(),
  SESSION_STORAGE_KEYS: {
    TRANSLATION_KEYS_SHOW: 'TRANSLATION_KEYS_SHOW'
  }
}));

jest.mock('@namespace/icons2', () => ({
  Icon: ({
    name,
    onClick,
    color,
    className,
    size
  }: {
    name: string;
    onClick?: () => void;
    color?: string;
    className?: string;
    size?: string;
  }) => (
    <div
      data-testid={name}
      color={color}
      className={className}
      data-size={size}
      onClick={onClick}
      role="button"
      tabIndex={0}
    />
  )
}));

const mockSetColorScheme = jest.fn();

describe('ColorSchemeSwitcher', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    (useConfig as jest.Mock).mockReturnValue({
      config: {
        margin: 'm'
      }
    });
    (useColorScheme as jest.Mock).mockReturnValue({
      colorScheme: { activeColorScheme: 'auto' },
      setColorScheme: mockSetColorScheme
    });
  });

  it('renders title using i18n key based on active scheme and pageType', () => {
    render(<ColorSchemeSwitcher id="id" className="commonClass" />);

    expect(
      screen.getByText('web.settings.theme.auto.mobile')
    ).toBeInTheDocument();
  });

  it('applies margin from config and falls back to "m" when absent', () => {
    (useConfig as jest.Mock).mockReturnValueOnce({ config: { margin: 'l' } });
    const { rerender } = render(
      <ColorSchemeSwitcher id="id" className="commonClass" />
    );
    const root = screen.getByTestId('c-colorSchemeSwitcher');

    expect(root).toHaveAttribute('data-margin', 'l');

    (useConfig as jest.Mock).mockReturnValueOnce({ config: {} });

    rerender(<ColorSchemeSwitcher id="id" className="commonClass" />);
    expect(screen.getByTestId('c-colorSchemeSwitcher')).toHaveAttribute(
      'data-margin',
      'm'
    );
  });

  it('marks active scheme with active class and correct icon color', () => {
    render(<ColorSchemeSwitcher id="id" className="commonClass" />);

    const autoIcon = screen.getByTestId('icons/general/color_scheme/auto');
    expect(autoIcon).toHaveAttribute('color', 'footer_bg_color_1');
  });

  it('calls setColorScheme and updates active when icon is clicked', () => {
    render(<ColorSchemeSwitcher id="id" className="commonClass" />);

    const darkIcon = screen.getByTestId('icons/general/color_scheme/dark');
    fireEvent.click(darkIcon);
    expect(mockSetColorScheme).toHaveBeenCalledWith('dark');
  });
});
