import clsx from 'clsx';
import { AText, Box, Button, Checkbox } from '@alf/uikit';
import { useGeneralRoutes } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import { LocalizedLink, useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { useMessage } from '../../hooks/useMessage';

import styles from './index.module.css';

const SubjectLink = ({
  message,
  isWithNextBtn = false,
  'data-role': dataRole,
  textSize
}) => {
  const { id, read, subject } = message;
  const { messagePreview } = useGeneralRoutes();

  return (
    <LocalizedLink
      className={styles.messageSubject}
      to={`${messagePreview}/${id}`}
    >
      <AText
        data-role={dataRole}
        className={styles.messageText}
        size={textSize}
        breed={!read ? 'B' : 'R'}
        color={!read ? 'po_txt_color_1' : 'po_txt_color_3'}
      >
        {subject}
      </AText>
      {isWithNextBtn && (
        <Icon
          size="s"
          color="txt_color_6"
          name="icons/general/nav/next"
          className={styles.icon}
        />
      )}
    </LocalizedLink>
  );
};

const MessageItem = ({
  message,
  isCanUnRead = false,
  isCanCheck = true,
  type,
  index,
  customClassName = '',
  itemClassName = '',
  textSize,
  deleteIconColor = 'btn_quaternary_color_4'
}) => {
  const { isDesktop } = useDeviceStore();
  const { dtSesent: dateSent, read, id } = message;
  const { selectMessage, deleteMessage, checkAsUnread, isSelected } =
    useMessage(id, type);
  const { f } = useI18n();
  const DATE_FORMATS_TYPES = f.getFormats();
  const formatDate = customClassName
    ? DATE_FORMATS_TYPES.MESSAGES_NEW
    : DATE_FORMATS_TYPES.MESSAGES;
  const messageDate = f
    .getDateTime({
      date: dateSent.split('.')[0],
      fromUTC: true,
      format: DATE_FORMATS_TYPES.API_WITH_TIME
    })
    .toFormat(formatDate);
  const containerProps = isDesktop
    ? {}
    : {
        direction: 'column',
        top: 's',
        className: clsx([
          styles.container,
          customClassName && styles.customStyle
        ])
      };

  return (
    <Box {...containerProps}>
      <Box
        data-role={`${index}-list-item-wrapper`}
        align="center"
        padding="s s s m"
        justify="between"
        className={clsx([
          styles.messageItem,
          customClassName && styles.customStyle,
          itemClassName
        ])}
      >
        <Box className={styles.messageInfoBlock}>
          {isCanCheck && (
            <Checkbox
              data-role={`${index}-list-item-checkbox`}
              className={styles.messageCell}
              onChange={selectMessage}
              checked={isSelected}
            />
          )}
          <AText
            data-role={`${index}-list-item-date`}
            className={clsx([
              styles.messageCell,
              !isDesktop ? styles.messageSubject : ''
            ])}
            breed={customClassName ? 'B' : 'R'}
            size={textSize}
            color="po_txt_color_1"
          >
            {messageDate}
          </AText>
          {isDesktop && (
            <SubjectLink
              data-role={`${index}-list-item-message`}
              message={message}
              isCanUnRead={isCanUnRead}
              textSize={textSize}
            />
          )}
        </Box>
        <Box align="center">
          {isCanUnRead && (
            <Button
              data-role={`${index}-list-item-button-mark-unread`}
              className={clsx([
                styles.actions,
                customClassName && styles.customStyle
              ])}
              onClick={checkAsUnread}
              disabled={!read}
              size="s"
              intent="quaternary"
            >
              <Icon
                size="s"
                color="btn_quaternary_color_4"
                name="icons/general/action/move_to"
              />
            </Button>
          )}
          <Button
            data-role={`${index}-list-item-button-delete`}
            className={clsx([
              styles.actions,
              customClassName && styles.customStyle
            ])}
            onClick={deleteMessage}
            size="s"
            intent="quaternary"
          >
            <Icon
              size="s"
              color={deleteIconColor}
              name="icons/general/action/delete"
            />
          </Button>
        </Box>
      </Box>
      {!isDesktop && (
        <Box
          align="center"
          padding="s s s m"
          className={clsx([
            styles.messageItem,
            styles.messageItemMobile,
            customClassName && styles.customStyle
          ])}
        >
          <SubjectLink
            data-role={`${index}-list-item-message`}
            message={message}
            isCanUnRead={isCanUnRead}
            isWithNextBtn={true}
            textSize={textSize}
          />
        </Box>
      )}
    </Box>
  );
};

export default MessageItem;
