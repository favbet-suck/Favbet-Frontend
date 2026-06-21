import { FC } from 'react';
import { AText, Box } from '@alf/uikit';
import {
  FORM_COMPONENTS_TYPES,
  FORM_VALIDATION_TYPES,
  FormBuilder,
  useFormMethods
} from '@namespace/forms';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { bonusType } from '../constants';
import { Slide } from '../types';

import styles from './index.module.css';

type SlideProps = {
  slide: Slide;
  handlePromoSubmit: (data: { promoCode: string }) => Promise<void>;
  handleSlideAction: () => void;
  formMethods: ReturnType<typeof useFormMethods>;
};

const componentsList = [
  {
    type: FORM_COMPONENTS_TYPES.INPUT_FIELD,
    name: 'promoCode',
    placeholder: 'web.bonuses.promocode.enter.promocode',
    validationTypes: [
      {
        type: FORM_VALIDATION_TYPES.REQUIRED,
        parameters: ['web.bonuses.promocode.requiredfield']
      }
    ],
    size: 'm',
    iconSize: 's',
    iconLeft: (
      <Icon
        className={styles.icon}
        color="input_dropdown_accent_color"
        size="s"
        name="icons/general/bonuses"
      />
    ),
    classNames: {
      wrapperClassName: styles.promoCodeInput
    }
  }
];

export const SlideComponent: FC<SlideProps> = ({
  slide,
  handlePromoSubmit,
  handleSlideAction,
  formMethods
}) => {
  const { t } = useI18n();

  const {
    bonusValueKey,
    defaultBonusValueKey,
    betterBonusValueKey,
    depositAmount,
    image,
    type
  } = slide;

  const isPromoPage = type === bonusType.PROMO;

  const handleIconClick = () => {
    if (isPromoPage) {
      const formData = formMethods.getValues();
      handlePromoSubmit({ promoCode: formData.promoCode });
    } else {
      handleSlideAction();
    }
  };

  return (
    <Box
      className={styles.slide}
      align="center"
      justify="between"
      onClick={handleIconClick}
    >
      <Box className={styles.imageContainer}>
        <img src={image} alt={image} className={styles.image} />
      </Box>

      {isPromoPage ? (
        <FormBuilder
          formMethods={formMethods}
          components={componentsList}
          onSubmit={handlePromoSubmit}
          formConfig={{ defaultValues: { promoCode: '' } }}
          wrapperClassName={styles.formClassName}
        />
      ) : (
        <Box direction="column" gap="xs">
          <Box gap="s">
            <AText breed="R" size="2xl" color="txt_color_1">
              {t(bonusValueKey)}
            </AText>
            <AText
              breed="R"
              size="2xl"
              color="txt_color_1"
              className={styles.strikethroughText}
            >
              {t(defaultBonusValueKey)}
            </AText>
            <AText breed="R" size="2xl" color="accent_color_4">
              {t(betterBonusValueKey)}
            </AText>
          </Box>
          <AText breed="R" size="s" color="txt_color_1">
            {t('web.registration.bonuspopup.mindeposit', [depositAmount])}
          </AText>
        </Box>
      )}

      <Box>
        <Icon
          size="l"
          color="btn_primary_txt_color_3"
          name="icons/general/right_s"
        />
      </Box>
    </Box>
  );
};
