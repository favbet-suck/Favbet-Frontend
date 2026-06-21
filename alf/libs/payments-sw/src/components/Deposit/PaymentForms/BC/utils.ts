const HOLDER_NAME_REQUIRED_SERVICE_IDS = [10622];

export const isCardHolderNameRequired = (serviceId: number) => {
  return HOLDER_NAME_REQUIRED_SERVICE_IDS.includes(serviceId);
};
