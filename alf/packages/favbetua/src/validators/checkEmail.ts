export const emailFormatValidator = () => ({
  pattern: {
    value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
    message: 'web.personaloffice.profile.data.emailformaterror'
  }
});

export const EMAIL_FORMAT_VALIDATOR = 'EMAIL_FORMAT_VALIDATOR';
