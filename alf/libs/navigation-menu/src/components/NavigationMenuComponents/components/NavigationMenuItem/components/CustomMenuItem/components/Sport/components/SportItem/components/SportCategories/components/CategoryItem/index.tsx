import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { FlagCountryId } from '@namespace/flags-icons/types';
import { LocalizedLink } from '@namespace/i18n';
import { Flag, Icon, SportIcon, SportIconId } from '@namespace/icons2';
import { Counter } from '../../../../../Counter';

import styles from './index.module.css';

export const CategoryItem = ({
  categoryName,
  countryId,
  categoryId,
  eventCount,
  isTournamentsExpanded,
  link,
  isHighlighted,
  icon,
  isDropdonwIconShown,
  onClick,
  isShowSportIconInsteadOfFlagIcon,
  categoryNameClassName
}: {
  categoryName: string;
  countryId?: number;
  categoryId?: number;
  eventCount: number;
  link: string;
  icon?: string;
  isHighlighted?: boolean;
  isTournamentsExpanded?: boolean;
  isDropdonwIconShown?: boolean;
  onClick?: () => void;
  isShowSportIconInsteadOfFlagIcon?: boolean;
  categoryNameClassName?: string;
}) => {
  if (eventCount === 0) {
    return null;
  }

  const defaultIcon = isShowSportIconInsteadOfFlagIcon ? (
    <SportIcon sportId={categoryId?.toString() as SportIconId} size="xs" />
  ) : (
    <Flag
      flagId={countryId as unknown as FlagCountryId}
      size="l"
      className={styles.flagIcon}
    />
  );

  return (
    <LocalizedLink
      to={link}
      className={clsx(styles.categoryItem, {
        [styles.active]: isHighlighted
      })}
      onClick={onClick}
    >
      <Box direction="row" align="center" gap="m">
        <Box className={styles.iconContainer}>
          {icon ? (
            <img src={icon} alt={categoryName} className={styles.icon} />
          ) : (
            defaultIcon
          )}
        </Box>
        <AText breed="R" size="s" className={categoryNameClassName}>
          {categoryName}
        </AText>
      </Box>
      {isDropdonwIconShown ? (
        <Icon
          name="icons/general/down"
          size="m"
          color="txt_color_1"
          className={clsx(
            styles.chevron,
            isTournamentsExpanded && styles.expanded
          )}
        />
      ) : (
        <Counter eventCount={eventCount} />
      )}
    </LocalizedLink>
  );
};
