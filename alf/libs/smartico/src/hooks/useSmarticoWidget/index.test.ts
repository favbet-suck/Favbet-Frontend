/* eslint-disable no-underscore-dangle */
import { renderHook } from '@testing-library/react';
import { useOtherSettings } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import { useUserStore } from '@namespace/user/src/store';
import { useIsSmarticoEnabled } from '../useIsSmarticoEnabled';
import { useSmarticoPopupSuspended } from '../useSmarticoPopupSuspended';
import { useSmarticoSuspendCallback } from '../useSmarticoSuspendCallback';
import { useSmarticoTheme } from '../useSmarticoTheme';
import { useSmarticoWidget } from './index';

jest.mock('@namespace/cms', () => ({
  useOtherSettings: jest.fn()
}));

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn()
}));

jest.mock('../useIsSmarticoEnabled', () => ({
  useIsSmarticoEnabled: jest.fn()
}));

jest.mock('../useSmarticoPopupSuspended', () => ({
  useSmarticoPopupSuspended: jest.fn()
}));

jest.mock('../useSmarticoSuspendCallback', () => ({
  useSmarticoSuspendCallback: jest.fn()
}));

jest.mock('../useSmarticoTheme', () => ({
  useSmarticoTheme: jest.fn()
}));

jest.mock('./index', () => {
  const originalModule = jest.requireActual('./index');
  return {
    ...originalModule,
    loadSmartico: jest.fn()
  };
});

interface WindowWithSmartico {
  _smartico_user_id?: string;
  _smartico_language?: string;
  _smartico_allow_localhost?: boolean;
  _smartico?: {
    setSkin?: (theme: string) => void;
  };
}

describe('useSmarticoWidget', () => {
  const mockSuspendSmartico = jest.fn();
  const mockThemeRef = { current: null };
  const mockSmarticoInit = jest.fn();
  const mockSmarticoOn = jest.fn();
  const mockSmarticoSetSkin = jest.fn();
  const win = window as unknown as WindowWithSmartico;

  beforeEach(() => {
    jest.clearAllMocks();

    useUserStore.setState({ id: 31212312 });

    (useI18n as jest.Mock).mockReturnValue({ language: 'en' });

    (useOtherSettings as jest.Mock).mockReturnValue({
      smarticoWidgetSettings: {
        smarticoLabelKey: '312312214-dasdsa1-3412dsads',
        smarticoBrandKey: '4235423fsafas12'
      }
    });

    (useIsSmarticoEnabled as jest.Mock).mockReturnValue({
      isSmarticoActive: true,
      isSmarticoEnabledInConfiguration: true
    });
    (useSmarticoSuspendCallback as jest.Mock).mockReturnValue(
      mockSuspendSmartico
    );
    (useSmarticoPopupSuspended as jest.Mock).mockReturnValue(false);
    (useSmarticoTheme as jest.Mock).mockReturnValue([
      'light-theme',
      mockThemeRef
    ]);

    (global as unknown as { smartico: unknown }).smartico = {
      init: mockSmarticoInit,
      on: mockSmarticoOn,
      setSkin: mockSmarticoSetSkin
    };

    const existingScript = document.getElementById('smarticoScript');
    if (existingScript) {
      existingScript.remove();
    }
  });

  afterEach(() => {
    delete (global as unknown as { smartico?: unknown }).smartico;
  });

  it('should set window variables when smartico is active', () => {
    renderHook(() => useSmarticoWidget());

    expect(win._smartico_user_id).toBe(31212312);
    expect(win._smartico_language).toBe('en');
  });

  it('should load smartico script when conditions are met', async () => {
    win._smartico_user_id = '23123111';
    win._smartico_language = 'en';

    renderHook(() => useSmarticoWidget());

    await new Promise((resolve) => setTimeout(resolve, 0));

    const script = document.getElementById(
      'smarticoScript'
    ) as HTMLScriptElement;
    expect(script).toBeTruthy();
    expect(script.src).toBe('https://libs.smartico.ai/smartico.js');
  });

  it('should update language when it changes', () => {
    win._smartico_user_id = '123213124';

    const { rerender } = renderHook(() => useSmarticoWidget());

    (useI18n as jest.Mock).mockReturnValue({ language: 'es' });

    rerender();

    expect(win._smartico_language).toBe('es');
  });

  it('should call setSkin when theme changes', () => {
    win._smartico = { setSkin: mockSmarticoSetSkin };

    renderHook(() => useSmarticoWidget());

    expect(mockSmarticoSetSkin).toHaveBeenCalledWith('light-theme');
  });

  it('should not call setSkin when smartico is inactive', () => {
    (useIsSmarticoEnabled as jest.Mock).mockReturnValue({
      isSmarticoActive: false,
      isSmarticoEnabledInConfiguration: true
    });

    win._smartico = { setSkin: mockSmarticoSetSkin };

    renderHook(() => useSmarticoWidget());

    expect(mockSmarticoSetSkin).not.toHaveBeenCalled();
  });

  it('should handle missing smartico settings', () => {
    (useOtherSettings as jest.Mock).mockReturnValue({});

    expect(() => {
      renderHook(() => useSmarticoWidget());
    }).not.toThrow();
  });
});
