import { isValidElement, ReactElement } from 'react';
import { FieldErrors } from 'react-hook-form';

const getFormError = (
  fieldName: string,
  errors: FieldErrors,
  t: (message: string, params?: string[]) => string,
  errorType = ''
): string | ReactElement | null => {
  const fieldErrors = errors[fieldName];

  if (!fieldErrors) {
    return null;
  }

  let message;

  if (Array.isArray(fieldErrors)) {
    if (errorType) {
      message = fieldErrors.find((err) => err.type === errorType)?.message;
    } else {
      const messages = fieldErrors.map((err) => err.message).filter(Boolean);
      message = messages.length === 1 ? messages[0] : messages;
    }
  } else {
    if (errorType && fieldErrors.type !== errorType) {
      return '';
    }
    message = fieldErrors.message;
  }

  if (!message) {
    return null;
  }

  if (isValidElement(message)) {
    return message;
  }

  if (Array.isArray(message)) {
    return t(message[0], message.slice(1));
  }

  if (typeof message === 'string') {
    if (isMessageTemplate(message)) {
      const parsed = parseMessageTemplate(message);
      return t(parsed[0], parsed.slice(1));
    }
    return t(message);
  }

  return '';
};

export default getFormError;

export function isMessageTemplate(value?: string) {
  return value ? /\{.*\}/.test(value) : false;
}

function parseMessageTemplate(value: string) {
  return value.split('{').map((i) => i.replace(/[\{\}\s]*/g, ''));
}
