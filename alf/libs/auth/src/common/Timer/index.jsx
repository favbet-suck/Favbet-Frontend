import { AText, Box } from '@alf/uikit';
import { getDurationFromMillis } from '@namespace/helpers';
import { useTimer } from '../../hooks/useTimer/useTimer';

export const Timer = ({
  onCancel,
  text,
  defaultValue,
  expiredText = '',
  'data-role': dataRole = ''
}) => {
  const { timer, isTimerExpired } = useTimer({
    defaultValue,
    onExpired: onCancel
  });

  if (isTimerExpired && expiredText) {
    return (
      <AText align="center" color="txt_color_2">
        {expiredText}
      </AText>
    );
  }

  return (
    <Box align="center" gap="xs">
      <AText align="center" color="txt_color_2">
        {text}
      </AText>

      <AText
        color="txt_color_2"
        size="m"
        data-role={dataRole && `${dataRole}-timer`}
      >
        {getDurationFromMillis(timer, 'mm:ss')}
      </AText>
    </Box>
  );
};
