import { AText, Box, Button } from '@alf/uikit';
import { BONUS_DETAILS_KEYS } from '@namespace/bonuses';
import { ActionButton } from '../ActionButton';

export const BonusButton = ({
  status,
  isShowButton,
  onAccept,
  buttonTitle,
  isActivation,
  isRequestProcessing,
  detailsList,
  classNames = {}
}) => {
  const { cardButton = '' } = classNames;
  if (isShowButton) {
    return (
      <ActionButton
        onClick={onAccept}
        status={status}
        title={buttonTitle}
        isActivation={isActivation}
        isRequestProcessing={isRequestProcessing}
        className={cardButton}
        actionType="color1"
        intent="primary"
        fullWidth={true}
      />
    );
  }

  const completionInfo = detailsList.find(
    (i) => i.key === BONUS_DETAILS_KEYS.DATE
  );

  if (!isShowButton && completionInfo) {
    return (
      <Button
        disabled="true"
        actionType="color2"
        intent="primary"
        fullWidth={true}
      >
        <Box direction="column" align="center" justify="center">
          <AText breed="BU" size="s">
            {completionInfo.name}
          </AText>
          <AText breed="R" size="xs">
            {completionInfo.value}
          </AText>
        </Box>
      </Button>
    );
  }

  return null;
};
