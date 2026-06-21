import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { LocalizedLink, useI18n } from '@namespace/i18n';

const HaveAnAccount = ({
  text,
  linkText,
  to,
  linkBreed = 'BU',
  linkColor = 'btn_quaternary_color_1',
  linkDecoration,
  textColor = 'txt_color_2',
  textSize = 'l',
  linkSize = 'l',
  classNames = {},
  analyticAction,
  linkReplace = false
}) => {
  const {
    registerClassName = '',
    haveAnAccountClassName = '',
    haveAnAccountTitleClassName
  } = classNames;
  const { t } = useI18n();

  return (
    <Box gap="s" justify="center" className={registerClassName}>
      <AText
        data-role="register-have-account-text"
        breed="R"
        size={textSize}
        color={textColor}
        className={haveAnAccountTitleClassName}
      >
        {t(text)}
      </AText>
      <AText
        onClick={() => analyticAction?.()}
        breed={linkBreed}
        size={linkSize}
        color={linkColor}
        component={LocalizedLink}
        to={to}
        data-role="login-page-register-btn"
        className={clsx(haveAnAccountClassName)}
        decoration={linkDecoration}
        replace={linkReplace}
      >
        {t(linkText)}
      </AText>
    </Box>
  );
};

export default HaveAnAccount;
