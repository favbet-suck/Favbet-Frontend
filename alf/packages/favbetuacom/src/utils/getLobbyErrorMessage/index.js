export const getLobbyErrorMessage = (errorCode) => {
  switch (errorCode) {
    case 'pds_1799':
      return 'web.lobby.error.already_in_use';

    case 'pds_-4':
      return 'web.lobby.error.unknown_token';

    case 'pds_2000':
      return 'web.lobby.error.domain_blocked';

    default:
      return `web.lobby.error.${errorCode}`;
  }
};
