const tryParseJson = (data: string) => {
  try {
    return JSON.parse(data);
  } catch (e) {
    // eslint-disable-next-line no-console
    console.error(e);
    return {};
  }
};

export const parseEventData = <T>(data: T) => {
  return typeof data === 'string' ? tryParseJson(data) : data;
};
