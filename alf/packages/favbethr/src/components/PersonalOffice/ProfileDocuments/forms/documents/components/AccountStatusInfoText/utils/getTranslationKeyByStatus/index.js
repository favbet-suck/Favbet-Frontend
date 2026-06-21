const getTranslationKeyByStatus = (statuses) => {
  if (statuses.isNotVerified) {
    return 'web.personaloffice.documents.info.nonverified';
  }

  return '';
};

export default getTranslationKeyByStatus;
