export const getActiveHandlesAndRequests = (): string => {
  const activeHandles: number | undefined =
    // eslint-disable-next-line no-underscore-dangle
    process._getActiveHandles?.().length;

  const activeRequests: number | undefined =
    // eslint-disable-next-line no-underscore-dangle
    process._getActiveRequests?.().length;

  return `activeHandles: ${activeHandles}, activeRequests: ${activeRequests}`;
};
