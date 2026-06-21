import { CARD_TYPE_PARAMETERS } from '@alf/validators';

// 1) Sorts card types by the length of the first prefix (longer prefixes are checked first).
// 2) Looks up the card type by checking if the card number starts with one of the prefixes.
export const getCardIssuer = (cardNumber: string) => {
  const number = cardNumber.toString();

  const cardType = CARD_TYPE_PARAMETERS.sort(
    (a, b) => b.prefixes[0].toString().length - a.prefixes[0].toString().length
  ).find((filteredCardType) =>
    filteredCardType.prefixes.some((prefix) =>
      number.startsWith(prefix.toString())
    )
  );

  return cardType ? cardType.name : null;
};
