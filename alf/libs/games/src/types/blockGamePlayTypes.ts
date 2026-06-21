import { INormalizedGame } from './gameTypes';

export type BlockGameModalButtonConfig = {
  onClick: () => void;
  text: string;
};

export type BlockGamePlayModalContentType = {
  iconName: string;
  message: string;
  button: BlockGameModalButtonConfig;
  showPlayDemoButton?: boolean;
};

export type VerificationStatusesUnion =
  | 'NOT_VERIFIED'
  | 'PENDING'
  | 'ADDITIONAL_DOCUMENT_REQUIRED_OTHER'
  | 'ADDITIONAL_DOCUMENT_REQUIRED_NOT_OTHER';

export type BlockGamePlayModalOtherSettingsType = {
  isGameLaunchPopupBlocker?: boolean;
  casinoVerificationPopups: {
    web: Partial<Record<VerificationStatusesUnion, string | undefined>>;
  };
};

export type BlockGameModalAdditionalProps = {
  game: INormalizedGame;
  serviceURL: string;
  isGameOpenedFromLauncher?: boolean;
  backTo?: string;
};

export type BlockGamePlayModalProps = {
  modalContent: BlockGamePlayModalContentType;
  closeModal: () => void;
} & BlockGameModalAdditionalProps;

export type CheckIfAvailableToPlayRealAndHandleBlockerModalType = (
  args: BlockGameModalAdditionalProps
) => { isAvailablePlayReal: boolean };
