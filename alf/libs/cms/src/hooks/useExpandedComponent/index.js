import { useEffect } from 'react';
import { layoutActions } from '../../storeLayout';
import { useComponentSettings } from '../useComponentSettings';

const { SET_COMPONENT_EXPANDED, UNSET_COMPONENT_EXPANDED } = layoutActions;

export const useExpandedComponent = () => {
  const { id } = useComponentSettings();

  useEffect(() => {
    SET_COMPONENT_EXPANDED(id);

    return () => {
      UNSET_COMPONENT_EXPANDED(id);
    };
  }, [id]);
};
