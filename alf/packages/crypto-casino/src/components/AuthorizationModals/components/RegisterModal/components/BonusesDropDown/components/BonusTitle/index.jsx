import { HTMLSnippet } from '@namespace/snippets';
import { noBonusChoice } from '../../constants';

export const BonusTitle = ({ bonus, affiliateId, t }) => {
  if (bonus.welcomePackId === null) {
    return t(noBonusChoice.title);
  }

  const affiliateSnippetId = bonus?.snippetByAffiliateId?.find(({ affid }) =>
    affid.includes(affiliateId)
  )?.snippet;

  return <HTMLSnippet snippetId={affiliateSnippetId || bonus.defaultSnippet} />;
};
