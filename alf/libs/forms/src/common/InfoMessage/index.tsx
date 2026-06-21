import { AText, InfoMessage as Info } from '@alf/uikit';

type InfoMessageProps = {
  icon?: string;
  label?: string;
  color?: string;
  classNames?: {
    wrapperClassName?: string;
    labelClassName?: string;
  };
};

const InfoMessage = ({
  icon = 'info',
  label = '',
  color = '',
  classNames = {
    wrapperClassName: '',
    labelClassName: ''
  }
}: InfoMessageProps) => (
  <Info icon={icon} className={classNames.wrapperClassName} color={color}>
    <AText className={classNames.labelClassName}>{label}</AText>
  </Info>
);

export default InfoMessage;
