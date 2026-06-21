export const withStep1ConfigMapper = (data) => (i, idx) =>
  idx === 0
    ? {
        ...i,
        config: {
          ...(i.config ?? {}),
          ...data
        }
      }
    : i;
