import { FC, useState } from 'react';
import { Box, Button, InfoMessage } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { ICurrentLimit, IFutureLimit, UserLimitPeriod } from '../../types';
import { ActiveLimits } from '../ActiveLimits';
import LimitForm from '../Form';

import styles from './index.module.css';

type MainPageProps = {
  type: string;
  handleTurnOffSubmit: () => void;
  currentLimit: ICurrentLimit;
  onSave: (data: UserLimitPeriod) => void;
  futureLimit: IFutureLimit | null;
  currency: string;
};

const MainPage: FC<MainPageProps> = ({
  type,
  currentLimit,
  onSave,
  futureLimit,
  currency,
  handleTurnOffSubmit
}) => {
  const { t } = useI18n();
  const [isShowFuture, setIsShowFuture] = useState(false);

  return (
    <>
      <InfoMessage color="txt_color_1" className={styles.info} breed="R">
        {t(`responsibleGambling.limits.${type}.infoMessage`)}
      </InfoMessage>

      <Box className={styles.container}>
        {currentLimit?.period && !isShowFuture ? (
          <>
            <ActiveLimits
              type={type}
              currency={currency}
              startDate={futureLimit?.activeSince || currentLimit.activeTill}
              currentLimit={currentLimit}
              futureLimit={futureLimit}
            />
            <Box gap="s" top="ms" className={styles.buttonWrapper}>
              {(futureLimit?.activeSince || !currentLimit.activeTill) && (
                <Button
                  intent="primary"
                  actionType="color2"
                  size="l"
                  fullWidth={true}
                  onClick={handleTurnOffSubmit}
                >
                  {t('responsibleGambling.limits.form.disable')}
                </Button>
              )}
              <Button
                intent="primary"
                actionType="color1"
                size="l"
                fullWidth={true}
                onClick={() => setIsShowFuture(true)}
              >
                {t('responsibleGambling.limits.form.edit')}
              </Button>
            </Box>
          </>
        ) : (
          <LimitForm
            onSubmit={onSave}
            currency={currency}
            className={styles.form}
          />
        )}
      </Box>
    </>
  );
};

export default MainPage;
