import { logAction } from '@namespace/analytics';
import { useABTestStore } from '../../store';

type LogActionProps = {
  userId?: string | number;
  ABSegments?: number[];
  additionalAttributes?: Record<string, string>;
};

const useABSegments = (segmentId: number, logActionType?: string) => {
  const abSegments = useABTestStore('abSegments');
  const includedVariant = abSegments?.find((segment) => segment === segmentId);

  return {
    includedVariant,
    logAction: (props: LogActionProps) => {
      const { userId: playerID, ABSegments, additionalAttributes = {} } = props;
      const currentSegments = ABSegments || abSegments; // props segments are used after login

      const currentIncludedVariant = currentSegments?.find(
        (segment) => segment === segmentId
      );
      if (currentIncludedVariant && playerID && logActionType) {
        logAction(logActionType, {
          playerID,
          dateTime: new Date().getTime(),
          currentIncludedVariant,
          ...additionalAttributes
        });
      }
    }
  };
};

export default useABSegments;
