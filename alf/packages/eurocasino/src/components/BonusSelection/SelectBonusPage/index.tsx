import { FC, useRef } from 'react';
import { AText, Box } from '@alf/uikit';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import {
  getBsActiveDepositBonuses,
  selectBonusSystemBonus
} from '@namespace/bonuses';
import { setUserPromoCode } from '@namespace/bonuses/src/api/setUserPromoCode';
import { useGeneralRoutes, useOtherSettings } from '@namespace/cms';
import { useFormMethods } from '@namespace/forms';
import { LOCAL_STORAGE_KEYS, setLocalStorageValue } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { useHistory } from '@namespace/router';
import { useUserStore } from '@namespace/user/src/store';
import { PROMO_CODE_ERROR_TEXT_LIST } from '../../../libs/bonuses/constants';
import { bonusType } from '../constants';
import TimerRegistration from '../TimerRegistration';
import { Bonus, SelectBonusPageType, Slide } from '../types';
import { SlideComponent } from './Slide';

import styles from './index.module.css';

type PromoCodeErrorCode = keyof typeof PROMO_CODE_ERROR_TEXT_LIST;

export const SelectBonusPage: FC<SelectBonusPageType> = ({
  onNextStep = () => {}
}) => {
  const { deposit } = useGeneralRoutes();
  const { t } = useI18n();
  const registrationDate = useUserStore('registrationDate');

  const formMethods = useFormMethods({ promoCode: '' });
  const { setError, reset } = formMethods;

  const rootRef = useRef<HTMLDivElement>(null);
  const { push } = useHistory();
  const { bonusesAfterRegistrationConfig = {} } = useOtherSettings();
  const {
    bonusesInfo = [],
    showPromo = false,
    bonusDuration,
    promocodeImage = ''
  } = bonusesAfterRegistrationConfig;

  const slides: Slide[] = [
    ...bonusesInfo.map((bonus: Bonus) => ({
      ...bonus,
      type: bonusType.BONUS
    })),
    ...(showPromo
      ? [
          {
            id: bonusType.PROMO,
            type: bonusType.PROMO,
            image: promocodeImage
          }
        ]
      : [])
  ];

  const handleSlideAction = async (slide: Slide): Promise<void> => {
    const { campaignId, depositAmount } = slide;

    logAction(LOG_ACTIONS.REGISTRATION_BONUS_POPUP_BONUS_SELECT, {
      campaignId
    });

    const { campaigns } = await getBsActiveDepositBonuses();

    const matchingBonus = campaigns?.find(
      (bonus) => bonus.campaignId === +campaignId
    );

    if (matchingBonus?.bonusId) {
      await selectBonusSystemBonus({ bonusId: matchingBonus.bonusId });
    }

    if (depositAmount) {
      setLocalStorageValue(
        LOCAL_STORAGE_KEYS.BONUS_SELECTION_AMOUNT,
        depositAmount
      );
    }

    push(deposit);
  };

  const handlePromoSubmit = async ({
    promoCode
  }: {
    promoCode: string;
  }): Promise<void> => {
    if (promoCode && promoCode.trim().length > 0) {
      const response = await setUserPromoCode({
        promocode: promoCode
      });
      if (response !== 0) {
        setError(
          'promoCode',
          'required',
          t(PROMO_CODE_ERROR_TEXT_LIST?.[response as PromoCodeErrorCode]) // TODO: Fix "as" for TS
        );
      } else {
        logAction(LOG_ACTIONS.REGISTRATION_BONUS_POPUP_PROMO_APPLY, {
          promocode: promoCode
        });
        reset({ values: { promoCode: '' } });
        push(deposit);
      }
    }
  };

  if (slides.length === 0) {
    return null;
  }

  return (
    <Box ref={rootRef} className={styles.popupContainer} direction="column">
      <div className={styles.closeIcon}>
        <Icon
          size="l"
          name="icons/general/action/close"
          color="white"
          onClick={() => {
            logAction(LOG_ACTIONS.REGISTRATION_BONUS_POPUP_CLOSE);
            onNextStep();
          }}
        />
      </div>
      <Box direction="column" className={styles.titleContainer}>
        <AText
          size="2xl"
          breed="BU"
          color="accent_color_4"
          align="center"
          justify="center"
        >
          {t('web.registration.bonuspopup.title.1')}
        </AText>
        <AText
          size="2xl"
          breed="BU"
          color="txt_color_1"
          align="center"
          justify="center"
        >
          {t('web.registration.bonuspopup.title.2')}
        </AText>
      </Box>

      <Box className={styles.timerContainer}>
        <TimerRegistration
          registrationDate={registrationDate}
          duration={bonusDuration}
        />
      </Box>
      <Box direction="column" gap="m" className={styles.slidesContainer}>
        {slides.map((slide) => (
          <SlideComponent
            key={slide.id}
            slide={slide}
            handlePromoSubmit={handlePromoSubmit}
            handleSlideAction={() => handleSlideAction(slide)}
            formMethods={formMethods}
          />
        ))}
      </Box>
    </Box>
  );
};
