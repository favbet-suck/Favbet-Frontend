import { DataCard } from '@alf/uikit';
import { useOutcomeCalculation } from '@namespace/common';
import { BetEventDetails } from '../EventDetails';
import { BetDetailsCardListProps, BetDetailsElement } from '../types';

import styles from './index.module.css';

export const BetDetailsCardList = ({
  elements = [],
  cardType
}: BetDetailsCardListProps) => {
  const outcomeCalculation = useOutcomeCalculation();
  return (
    <>
      {elements.map(
        (
          {
            outcomeName,
            resultTypeName,
            marketName,
            sportName,
            carditemResult,
            carditemResultText,
            eventName,
            outcomeCoef,
            resultTotal,
            ...rest
          }: BetDetailsElement,
          index
        ) => {
          const key = `card-${index}`;
          return (
            <DataCard
              key={key}
              header={
                <>
                  <div>
                    <div className={styles.outcomeName}>
                      <span>{outcomeName}</span>
                    </div>
                    {sportName !== 'Bonus' && ( // it's no way way to check is it bonus
                      <div className={styles.resultType}>
                        {`${resultTypeName} - ${marketName}`}
                      </div>
                    )}
                  </div>
                  <div>
                    <div className={styles.coef}>
                      {outcomeCalculation(outcomeCoef)}
                    </div>
                    <div
                      className={`${styles.carditemResult} ${
                        styles[(carditemResult ?? '').toLowerCase()]
                      }`}
                    >
                      {carditemResultText}
                    </div>
                  </div>
                </>
              }
              content={
                <>
                  <div>
                    <div className={styles.eventName}>{eventName}</div>
                    <BetEventDetails
                      {...rest}
                      sportName={sportName}
                      className={styles.eventDetails}
                      cardType={cardType}
                    />
                    <div className={styles.resultName}>
                      {resultTotal || '\u2014'}
                    </div>
                  </div>
                </>
              }
            />
          );
        }
      )}
    </>
  );
};
