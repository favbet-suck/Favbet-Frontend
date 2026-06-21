import { Box } from '@alf/uikit';
import {
  BonusDetailItem,
  DoubleNormalizedBsBonusType,
  NormalizedCrmFreeSpinBonusType,
  NormalizedCrmFundsBonusType,
  NormalizedCrmRiskFreeBonusType,
  NormalizedJackpotBonusType
} from '../../../../types';
import StatusLabel from '../../../StatusLabel';
import BonusImage from '../BonusImage';
import { BonusInfo } from '../BonusInfo';

import styles from '../../index.module.css';

export const CardContent = ({
  bonus,
  status,
  imageUrl = '',
  name = '',
  detailsList,
  id,
  classNames,
  isBonusDetailsLinkVisible,
  isBsBonus,
  cardType
}: {
  bonus:
    | NormalizedCrmFundsBonusType
    | NormalizedCrmFreeSpinBonusType
    | NormalizedCrmRiskFreeBonusType
    | DoubleNormalizedBsBonusType
    | NormalizedJackpotBonusType;
  status: string;
  imageUrl?: string;
  name: string;
  detailsList: BonusDetailItem[];
  id?: number;
  classNames: Record<string, string>;
  isBonusDetailsLinkVisible: boolean;
  isBsBonus?: boolean;
  cardType?: string;
}) => {
  return (
    <Box
      align="start"
      className={`${styles[`card_${status}` as keyof typeof styles] || ''} ${styles.content}`}
      data-role="card-content"
    >
      <StatusLabel
        status={status}
        className={styles.status}
        classNames={classNames}
      />
      <BonusImage bonus={bonus} oldImageUrl={imageUrl} />
      <BonusInfo
        name={name}
        id={id}
        className={`${styles[`card_${status}` as keyof typeof styles] || ''}`}
        status={status}
        detailsList={detailsList}
        isBonusDetailsLinkVisible={isBonusDetailsLinkVisible}
        isBsBonus={isBsBonus}
        cardType={cardType}
      />
    </Box>
  );
};
