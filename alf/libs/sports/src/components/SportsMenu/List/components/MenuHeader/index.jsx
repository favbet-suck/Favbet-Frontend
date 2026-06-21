import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { AdvFilterButton } from '../../../../AdvancedFilter';

import styles from './index.module.css';

export const MenuHeader = ({
  title = '',
  subTitle = '',
  isLive = false,
  hideAdvFilter = false,
  classNames = {},
  'data-role': dataRole
}) => {
  const { t } = useI18n();
  const {
    headerClassName = '',
    titleClassName = '',
    subTitleClassName = ''
  } = classNames;

  return (
    <Box
      data-role={dataRole && `${dataRole}-menu-header`}
      className={clsx([
        styles.header,
        headerClassName,
        isLive && styles.headerLive
      ])}
      justify="between"
    >
      <Box align="center" className={styles.titleWrapper}>
        <AText
          breed="B"
          size="l"
          className={clsx(titleClassName, styles.decorationText)}
        >
          {`${t(`sportsBook.sportsMenu.${title}`)}`}
        </AText>
        {subTitle && (
          <>
            &nbsp;
            <AText
              breed="R"
              size="m"
              className={clsx(subTitleClassName, styles.decorationText)}
            >
              {t(`sportsBook.sportsMenu.${subTitle}`)}
            </AText>
          </>
        )}
      </Box>
      {isLive && (
        <Box align="center" className={styles.sportNameSecondHalf}>
          <AText
            size="s"
            breed="B"
            color="btn_crossection_txt_color_2"
            transform="uppercase"
            className={styles.decorationText}
          >
            {t('sports.sportsMenu.header.liveTitle')}
          </AText>
          <Icon
            className={styles.secondHalfIcon}
            name="icons/general/nav/go-to-circle"
            color="btn_crossection_txt_color_2"
            size="xs"
          />
        </Box>
      )}
      {!isLive && !hideAdvFilter && <AdvFilterButton showTitle={true} />}
    </Box>
  );
};
