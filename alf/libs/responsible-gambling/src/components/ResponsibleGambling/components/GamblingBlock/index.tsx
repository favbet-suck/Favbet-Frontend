import { FC } from 'react';
import clsx from 'clsx';
import { AText, Box, Button } from '@alf/uikit';
import { useOtherSettings } from '@namespace/cms/src/storeSettings';
import { LocalizedLink, useI18n } from '@namespace/i18n';
import { GAMBLING_BLOCKS } from '../../../../constants';
import { GamblingBlockType } from '../../../../types';
import ResponsibleGamingLink from '../ResponsibleGamingLink';

import styles from './index.module.css';

interface IProps {
  type: GamblingBlockType;
  classNames?: {
    wrapperClassName?: string;
    titleClassName?: string;
  };
  showResponsibleGamingLink: boolean;
  supportSection: string[];
}

const GamblingBlock: FC<IProps> = ({
  type,
  classNames = {},
  showResponsibleGamingLink,
  supportSection = []
}) => {
  const { t } = useI18n();
  const { isHiddenSelfExclusionLimit } = useOtherSettings();
  if (isHiddenSelfExclusionLimit && type === 'exclusionLimit') {
    return null;
  }

  const { title, description, link } = GAMBLING_BLOCKS[type] || {};

  const { wrapperClassName = '', titleClassName = '' } = classNames;

  const isNeedSupportText = supportSection.includes(type);

  return (
    <>
      <Box
        direction="column"
        className={clsx([
          styles.gamblingBlock,
          isNeedSupportText && styles.withSupport,
          wrapperClassName
        ])}
      >
        <AText
          breed="BU"
          size="xl"
          color="po_txt_color_1"
          className={clsx(styles.gamblingBlockTitle, titleClassName)}
        >
          {t(title)}
        </AText>
        {description.map((descPart: string) => (
          <AText
            key={descPart}
            breed="R"
            size="s"
            color="po_txt_color_3"
            className={styles.gamblingBlockDescription}
          >
            {t(descPart)}
          </AText>
        ))}
        <ResponsibleGamingLink
          componentType={type}
          showResponsibleGamingLink={showResponsibleGamingLink}
        />
        <Button
          to={link}
          component={LocalizedLink}
          actionType="color1"
          size="l"
          intent="secondary"
          className={styles.button}
        >
          {t('responsibleGambling.lobby.detailsButton')}
        </Button>
      </Box>
      {isNeedSupportText && (
        <AText
          className={styles.supportText}
          color="po_txt_color_3"
          size="s"
          align="left"
          breed="R"
        >
          <p
            dangerouslySetInnerHTML={{
              __html: t('responsibleGambling.lobby.supportInfo')
            }}
          />
        </AText>
      )}
    </>
  );
};

export default GamblingBlock;
