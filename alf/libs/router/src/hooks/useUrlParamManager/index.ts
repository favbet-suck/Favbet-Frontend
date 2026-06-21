import { useLocation, useNavigate, useSearchParams } from 'react-router';
import { getCleanHash } from '../../utils/getCleanHash';

type LocationTarget = 'query' | 'hash' | 'auto';

export const useUrlParamManager = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { hash, search, pathname } = useLocation();
  const navigate = useNavigate();

  const readHashParams = (rawHash?: string) => {
    const hashString = getCleanHash(rawHash ?? hash ?? '');
    return new URLSearchParams(hashString);
  };

  const getParamsByTarget = (target: LocationTarget) => {
    if (target === 'query') {
      return new URLSearchParams(searchParams.toString());
    }
    return readHashParams();
  };

  const applyParamsUpdate = (
    target: LocationTarget,
    update: (params: URLSearchParams) => void,
    replaceHistory: boolean
  ) => {
    if (target === 'query') {
      const nextSearchParams = new URLSearchParams(searchParams.toString());
      update(nextSearchParams);
      setSearchParams(nextSearchParams, { replace: replaceHistory });
      return;
    }
    const nextHashParams = readHashParams();
    update(nextHashParams);
    const nextHash = nextHashParams.toString();
    navigate(
      {
        pathname,
        search,
        hash: nextHash ? `#${nextHash}` : ''
      },
      { replace: replaceHistory }
    );
  };

  const detectExistingTarget = (paramName: string): LocationTarget => {
    if (searchParams.get(paramName) !== null) {
      return 'query';
    }
    if (readHashParams().get(paramName) !== null) {
      return 'hash';
    }
    return 'query';
  };

  const resolveTarget = (paramName: string, target: LocationTarget) =>
    target === 'auto' ? detectExistingTarget(paramName) : target;

  const getParam = (
    paramName: string,
    target: LocationTarget = 'auto',
    returnKey: boolean = false
  ) => {
    const effectiveTarget = resolveTarget(paramName, target);
    const source = getParamsByTarget(effectiveTarget);
    const keyExists = source.has(paramName);

    if (returnKey && keyExists) {
      return paramName;
    }

    return source.get(paramName);
  };

  const setParam = (
    paramName: string,
    value: string,
    target: LocationTarget = 'auto',
    replaceHistory = true
  ) => {
    const effectiveTarget = resolveTarget(paramName, target);
    applyParamsUpdate(
      effectiveTarget,
      (params) => {
        params.set(paramName, value);
      },
      replaceHistory
    );
  };

  const deleteParam = (
    paramName: string,
    target: LocationTarget = 'auto',
    replaceHistory = true
  ) => {
    const effectiveTarget = resolveTarget(paramName, target);
    applyParamsUpdate(
      effectiveTarget,
      (params) => {
        params.delete(paramName);
      },
      replaceHistory
    );
  };

  return { getParam, setParam, deleteParam, detectExistingTarget };
};
