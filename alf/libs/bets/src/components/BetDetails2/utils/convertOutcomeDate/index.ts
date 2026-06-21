type DateFormatter = {
  getFormats: () => Record<string, string>;
  getDateTime: (args: { date: number }) => {
    toFormat: (format: string) => string;
  };
};

export const convertOutcomeDate = (
  outcomeDate: number | undefined,
  f: DateFormatter,
  type: 'date' | 'time' = 'time'
): string => {
  const DATE_FORMATS_TYPES = f.getFormats();
  return outcomeDate
    ? f
        .getDateTime({ date: outcomeDate * 1000 }) // convert to milliseconds
        .toFormat(
          `${
            type === 'date'
              ? DATE_FORMATS_TYPES.EVENTS_LINE_DATE
              : DATE_FORMATS_TYPES.EVENTS_LINE_TIME
          }`
        )
    : '';
};
