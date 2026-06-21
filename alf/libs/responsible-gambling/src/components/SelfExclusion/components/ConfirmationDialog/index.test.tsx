import { fireEvent, render } from '@testing-library/react';
import { ConfirmationDialog } from './index';

jest.mock('@namespace/cms', () => ({
  useSiteSettings: jest.fn().mockReturnValue({}),
  useOtherSettings: jest.fn().mockReturnValue({
    otherSettings: {
      responsibleGambling: {
        showSelfExclusionMessage: false
      }
    }
  })
}));

describe('ConfirmationDialog', () => {
  const handleAccept = jest.fn();
  const handleCancel = jest.fn();

  it('should call handleAccept after click on Accept button', () => {
    const { getByText } = render(
      <ConfirmationDialog
        handleAccept={handleAccept}
        handleCancel={handleCancel}
      />
    );

    const acceptButton = getByText(
      'responsibleGambling.exclusionLimit.confirmDialog.accept'
    );
    fireEvent.click(acceptButton);

    expect(handleAccept).toHaveBeenCalledTimes(1);
  });

  it('should call handleCancel after click on Cancel button', () => {
    const { getByText } = render(
      <ConfirmationDialog
        handleAccept={handleAccept}
        handleCancel={handleCancel}
      />
    );

    const cancelButton = getByText(
      'responsibleGambling.exclusionLimit.confirmDialog.cancel'
    );
    fireEvent.click(cancelButton);

    expect(handleCancel).toHaveBeenCalledTimes(1);
  });
});
