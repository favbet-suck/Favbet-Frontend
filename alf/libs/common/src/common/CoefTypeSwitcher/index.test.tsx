import { ReactNode } from 'react';
import { render } from '@testing-library/react';
import { CoefTypeSwitcher } from './index';

jest.mock('@namespace/i18n', () => ({
  useI18n: () => ({
    t: (key: string) => key
  })
}));

jest.mock('@namespace/user/src/storeCoefType', () => ({
  coefTypeActions: { SET_COEF_TYPE: jest.fn() },
  useCoefTypeStore: jest.fn(() => 'decimal')
}));

jest.mock('../../hooks/useUserSettings', () => ({
  useUserSettings: jest.fn(() => ({
    availableCoefType: ['decimal', 'american', 'honkong', 'fraction']
  }))
}));

jest.mock('@namespace/themes', () => ({
  COLOR_SCHEME: { SECONDARY: 'secondary' }
}));

jest.mock('@alf/uikit', () => ({
  Box: ({ children }: { children: ReactNode }) => <div>{children}</div>,
  Select: ({ 'data-role': dataRole }: { 'data-role'?: string }) => (
    <div data-role={dataRole} />
  ),
  SELECT_TYPE: {
    ADDITIONAL: 'additional'
  }
}));

describe('CoefTypeSwitcher', () => {
  it('should render CoefTypeSwitcher with default params', () => {
    const { container } = render(<CoefTypeSwitcher />);
    expect(container).toMatchSnapshot();
  });

  it('should render CoefTypeSwitcher with params', () => {
    const { container } = render(
      <CoefTypeSwitcher switcherClassName="switcherContainer" />
    );
    expect(container).toMatchSnapshot();
  });
});
