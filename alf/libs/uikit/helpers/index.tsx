/* some helpers for stories here */
export const Br = () => <div style={{ height: 16 }} />;

export const StorySmallContent = ({
  children
}: {
  children: React.ReactNode;
}) => <div style={{ maxWidth: 300 }}>{children}</div>;

export const getStory = ({
  title = '',
  component,
  ...rest
}: {
  title?: string;
  component?: React.ReactNode;
}) => ({
  title,
  component,
  ...rest
});

export const getInputVariant = (variant?: string) => {
  const normalizedVariant = variant ?? '';

  const isVariant = (value: string) => normalizedVariant === value;

  return {
    isVariant,
    isCompact: normalizedVariant === 'compact'
  };
};
