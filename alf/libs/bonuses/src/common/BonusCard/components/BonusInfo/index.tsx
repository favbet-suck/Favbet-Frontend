import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { BonusDetailItem } from '../../../../types';
import { BonusProgressDetails } from '../../../BonusProgressDetails';

import styles from '../../index.module.css';

export const BonusInfo = ({
  name = '',
  className = '',
  detailsList,
  id,
  isBonusDetailsLinkVisible,
  isBsBonus,
  status,
  cardType
}: {
  name: string;
  className?: string;
  detailsList: BonusDetailItem[];
  id?: number;
  isBonusDetailsLinkVisible: boolean;
  isBsBonus?: boolean;
  status: string;
  cardType?: string;
}) => {
  const { t } = useI18n();

  return (
    <Box
      direction="column"
      className={`${className} ${styles.info}`}
      data-role="bonus-info-container"
    >
      <AText
        color="po_txt_color_1"
        breed="BU"
        size="m"
        className={styles.title}
        data-testid="bonus-name"
        data-role="bonus-name"
      >
        {t(`content.bonus.template.name.${isBsBonus ? 'bs.' : ''}${id}`, name)}
      </AText>
      <BonusProgressDetails
        detailsList={detailsList}
        className={styles.bonusDetails}
        status={status}
      />
      {isBonusDetailsLinkVisible && (
        <Box
          justify="start"
          align="center"
          className={styles.detailsLink}
          data-role="bonus-details-link"
        >
          <AText
            breed="R"
            size="s"
            color="accent_color_1"
            className={styles.bonusDetailsTxt}
            data-role="bonus-details-text"
          >
            {t(`bonuses.bonusCard.${cardType}.details`)}
          </AText>
          <Icon
            size="xs"
            name="icons/general/nav/go-to"
            color="accent_color_1"
            data-role="bonus-details-icon"
          />
        </Box>
      )}
    </Box>
  );
};
