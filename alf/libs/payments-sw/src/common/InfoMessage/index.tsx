import { FC, HTMLAttributes } from 'react';
import { InfoMessage as DefaultInfoMessage } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';

interface InfoMessageProps extends HTMLAttributes<HTMLDivElement> {
  customMessageComp?: FC;
  message: string;
}

export const InfoMessage: FC<InfoMessageProps> = ({
  customMessageComp: CustomMessage,
  message,
  ...rest
}) => {
  const { t } = useI18n();
  return (
    <>
      {CustomMessage ? (
        <CustomMessage />
      ) : (
        <DefaultInfoMessage icon="info" {...rest}>
          {t(message)}
        </DefaultInfoMessage>
      )}
    </>
  );
};
