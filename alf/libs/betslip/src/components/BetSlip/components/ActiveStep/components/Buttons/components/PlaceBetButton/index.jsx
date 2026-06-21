import { Button } from '@alf/uikit';
import {
  FE_TEST_OPTIONS_VARIANTS,
  FE_TESTS_VARIANTS,
  useFETest
} from '@namespace/ab-test';

export const PlaceBetButton = ({
  possibleWin,
  isProcessing,
  disabledButton,
  placeBetHandler,
  mainButtonTitle
}) => {
  const variant = useFETest(FE_TESTS_VARIANTS.TEST_BETSLIP_BUTTON);

  const placeBetDataRole = `betslip-button-${
    isProcessing ? 'processing' : 'make-bet'
  }`;

  const actionType =
    variant === FE_TEST_OPTIONS_VARIANTS.VARIANT_B ? 'color2' : 'color1';

  return (
    <Button
      size="l"
      fullWidth={true}
      key={possibleWin}
      actionType={actionType}
      onClick={placeBetHandler}
      processing={isProcessing}
      disabled={disabledButton}
      data-role={disabledButton ? `betslip-button-disable` : placeBetDataRole}
    >
      {mainButtonTitle}
    </Button>
  );
};
