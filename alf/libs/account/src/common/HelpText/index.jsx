import { AText } from '@alf/uikit';
import { getDurationFromMillis } from '@namespace/helpers';

const TextWithDuration = ({
  text,
  type = 'info',
  time = 0,
  timeFormat = 'mm:ss',
  textWithDurationProps = {}
}) => {
  const {
    infoColor = 'po_txt_color_3',
    infoCounterColor = 'po_txt_color_1',
    counterClassName
  } = textWithDurationProps;

  const color = {
    info: infoColor,
    error: 'input_error_txt'
  };
  const counterColor = {
    info: infoCounterColor,
    error: 'input_error_txt'
  };

  return (
    <>
      <AText
        breed="B"
        size="s"
        color={counterColor[type]}
        className={counterClassName}
      >
        {getDurationFromMillis(time, timeFormat)}
      </AText>
      &nbsp;
      <AText breed="R" size="s" color={color[type]}>
        {text}
      </AText>
    </>
  );
};

export default TextWithDuration;
