import { useEffect } from 'react';
import { useHead } from '../../hooks/useHead';
import { usePageMetaData } from '../../hooks/usePageMetaData';
import { metaDataStoreActions } from '../../store/meta';

const { SET_REPLACERS } = metaDataStoreActions;

/*
  need isWithOgElements in cases when needed replacers in "og:" like elements
  which HeaderLinks element can't provide
*/

export const Meta = ({
  replacers,
  isWithOgElements = false
}: {
  replacers: (string | number | undefined)[];
  isWithOgElements?: boolean;
}) => {
  const { title, description } = usePageMetaData(replacers);

  useEffect(() => {
    SET_REPLACERS(replacers);

    return () => {
      SET_REPLACERS([]);
    };
  }, [replacers]);

  useHead({
    title,

    meta: [
      Boolean(description) && { name: 'description', content: description },

      isWithOgElements &&
        Boolean(description) && {
          property: 'og:description',
          content: description
        },

      isWithOgElements &&
        Boolean(title) && { property: 'og:title', content: title }
    ]
  });

  return null;
};
