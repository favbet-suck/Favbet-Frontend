import { fireEvent, render, screen } from '@testing-library/react';
import { lensPath, set } from 'ramda';
import { LINE_VIEW_TYPES } from '@namespace/common';
import { userActions, useUserStore } from '@namespace/user/src/store';
import { SettingsLineView } from './index';

const CHANGE_LINE_VIEW = jest.spyOn(userActions, 'CHANGE_LINE_VIEW');

jest.mock('@namespace/i18n', () => ({
  useI18n: () => ({
    t: (key: string) => key
  })
}));

jest.mock('@namespace/icons2', () => ({
  Icon: ({ name }: { name: string }) => <span data-icon={name} />
}));

describe('SettingsLineView', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  function renderWithLineView(lineViewType: string) {
    useUserStore.setState(
      set(lensPath(['settings', 'lineViewType']), lineViewType)
    );

    return render(<SettingsLineView />);
  }

  it('renders both line view buttons', () => {
    renderWithLineView(LINE_VIEW_TYPES.BUTTON);

    expect(
      screen.getByRole('button', { name: 'web.settings.lineView.button' })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'web.settings.lineView.table' })
    ).toBeInTheDocument();
  });

  it('calls CHANGE_LINE_VIEW when clicking the Table button', () => {
    renderWithLineView(LINE_VIEW_TYPES.BUTTON);

    fireEvent.click(
      screen.getByRole('button', { name: 'web.settings.lineView.table' })
    );

    expect(CHANGE_LINE_VIEW).toHaveBeenCalledWith(LINE_VIEW_TYPES.TABLE);
  });
});
