import { AText } from '@alf/uikit';

export const ArticleText = ({ text }: { text: string | null }) => {
  if (!text) {
    return null;
  }

  return (
    <AText breed="R" size="l">
      {text}
    </AText>
  );
};
