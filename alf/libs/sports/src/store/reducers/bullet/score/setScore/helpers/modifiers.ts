import type {
  ByResultTypeNode,
  ResultTypeId,
  ScopeData,
  ScopeDataNode,
  ScopeId
} from '../../../../../types';

const generateResultTypeDataItem = (
  scopeId: ScopeId,
  playerNumber: number,
  newValue: number
): ScopeDataNode => ({
  scopeData: [
    { number: playerNumber, value: newValue },
    { number: playerNumber === 1 ? 2 : 1, value: 0 }
  ],
  scopeId
});

/**
 * Replaces value in scoreboard.byResultType by the given resultTypeId, scopeId and playerNumber
 */
export const modifyByResultTypeData = (
  initialData: ByResultTypeNode[],
  resultTypeId: ResultTypeId,
  scopeId: ScopeId,
  playerNumber: number,
  newValue: number
): ByResultTypeNode[] => {
  let modifiedData = structuredClone(initialData);

  const byResultIdx = modifiedData.findIndex(
    (el) => el.resultTypeId === resultTypeId
  );
  if (byResultIdx !== -1) {
    const byScopeIdIdx = modifiedData[byResultIdx].resultTypeData.findIndex(
      (el) => el.scopeId === scopeId
    );

    if (byScopeIdIdx !== -1) {
      const scopeDataNode =
        modifiedData[byResultIdx].resultTypeData[byScopeIdIdx];
      scopeDataNode.scopeData = scopeDataNode.scopeData.map(
        ({ number, value }) => {
          if (number === playerNumber) {
            return {
              value: newValue + value,
              number
            };
          }
          return { number, value };
        }
      ) as ScopeData;
    } else {
      modifiedData[byResultIdx].resultTypeData = [
        ...modifiedData[byResultIdx].resultTypeData,
        generateResultTypeDataItem(scopeId, playerNumber, newValue)
      ];
    }
  } else {
    modifiedData = [
      ...modifiedData,
      {
        resultTypeData: [
          generateResultTypeDataItem(scopeId, playerNumber, newValue)
        ],
        resultTypeId
      }
    ];
  }

  return modifiedData;
};

export const modifyTotalData = (
  initialData: ScopeDataNode[],
  scopeId: ScopeId,
  playerNumber: number,
  newValue: number
): ScopeDataNode[] => {
  const modifiedData = structuredClone(initialData);

  const resultTypeDataItemIdx = modifiedData.findIndex(
    (i) => i.scopeId === scopeId
  );

  if (resultTypeDataItemIdx !== -1) {
    const scopeDataItemIdx = modifiedData[
      resultTypeDataItemIdx
    ].scopeData.findIndex(({ number }) => number === playerNumber);
    modifiedData[resultTypeDataItemIdx].scopeData[scopeDataItemIdx] = {
      number: playerNumber,
      value:
        newValue +
        modifiedData[resultTypeDataItemIdx].scopeData[scopeDataItemIdx].value
    };
  }

  return modifiedData;
};
