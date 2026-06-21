const PHONE_UA = '+$1 $2 $3-$4-$5';

export const formatPhone = (value) =>
  value
    .replace('+', '')
    .replace(/(\d{3})(\d{2})(\d{3})(\d{2})(\d{2})/, PHONE_UA)
    .replaceAll('-', ' -');
