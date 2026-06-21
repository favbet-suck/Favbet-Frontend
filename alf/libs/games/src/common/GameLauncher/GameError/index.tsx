import React from 'react';
import clsx from 'clsx';
import { AText, Box, Button } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { Image } from '@namespace/icons2';
import { useHistory } from '@namespace/router';
import { useGetGameLaunchError } from '../../../hooks';
import { IGameErrorProps } from './types';

import styles from './index.module.css';

export const GameError: React.FC<IGameErrorProps> = ({ errorCode }) => {
  const { t } = useI18n();
  const { push } = useHistory();
  const errorData = useGetGameLaunchError(errorCode);
  const {
    errorTextTranslationKey,
    linkTo,
    linkTextTranslationKey,
    errorSubTextTranslationKey,
    isUnverifiedLayout
  } = errorData;

  const iconName = isUnverifiedLayout
    ? 'general/video-crash'
    : 'general/folder_with_chain';

  return (
    <Box
      direction="column"
      align="center"
      justify="center"
      className={isUnverifiedLayout ? styles.wrapperUnverified : styles.wrapper}
      data-role="game-error-wrapper"
    >
      <Image
        name={iconName}
        className={isUnverifiedLayout ? styles.imageSmall : styles.image}
        alt=""
        data-role="game-error-image"
      />
      <AText
        className={clsx([isUnverifiedLayout ? styles.mainText : styles.text])}
        breed={isUnverifiedLayout ? 'B' : 'BU'}
        align="center"
        data-role="game-error-text"
      >
        {t(errorTextTranslationKey)}
      </AText>
      {errorSubTextTranslationKey && (
        <AText
          className={clsx([styles.subText])}
          breed="R"
          align="center"
          data-role="game-error-sub-text"
          size="xl"
        >
          {t(errorSubTextTranslationKey)}
        </AText>
      )}
      {linkTo && linkTextTranslationKey && (
        <Box
          className={
            isUnverifiedLayout
              ? styles.buttonLinkWrapperUnverified
              : styles.buttonLinkWrapper
          }
          data-role="game-error-button-link-wrapper"
        >
          <Button
            onClick={() => push(linkTo)}
            intent={isUnverifiedLayout ? 'primary' : 'secondary'}
            actionType={isUnverifiedLayout ? undefined : 'color3'}
            size={isUnverifiedLayout ? 'l' : 's'}
            data-role="game-error-button-link"
            className={clsx([
              isUnverifiedLayout && styles.buttonLinkUnverified
            ])}
          >
            {t(linkTextTranslationKey)}
          </Button>
        </Box>
      )}
    </Box>
  );
};
