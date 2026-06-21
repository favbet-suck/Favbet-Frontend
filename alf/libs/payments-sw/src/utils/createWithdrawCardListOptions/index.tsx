import type { JSX } from 'react';
import { type TFunction } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { Token } from '../../api/tokens/types';

interface CreateWithdrawCardListOptionsParams {
  userTokens?: Token[];
  styles: Record<string, string>;
  t: TFunction;
  isWithdrawHasDocRequestedNotification?: boolean;
}

export interface WithdrawCardListOption {
  title: string;
  value: string;
  hasNtf?: true;
  ntf?: string;
  iconElement?: JSX.Element;
}

export const createWithdrawCardListOptions = ({
  userTokens,
  styles,
  t,
  isWithdrawHasDocRequestedNotification
}: CreateWithdrawCardListOptionsParams): WithdrawCardListOption[] => {
  return (
    userTokens?.map(({ hasNtf, name, paymentToken }) => {
      const params =
        isWithdrawHasDocRequestedNotification && hasNtf
          ? {
              hasNtf,
              ntf: t(
                'personaloffice.balance.sw.forms.selectcardnumber.additionalVerificationNeeded.info'
              ),
              iconElement: (
                <Icon
                  className={styles.dropDownIcon}
                  name="icons/general/state/in-process"
                  color="input_error_txt"
                  size="s"
                />
              )
            }
          : {};
      return {
        ...params,
        title: name,
        value: paymentToken
      };
    }) || []
  );
};
