import { AText } from '@alf/uikit';

export const Counter = ({ eventCount }: { eventCount: number }) => (
  <AText
    breed="R"
    size="s"
    align="center"
    style={{ width: '22px', flexShrink: 0 }}
  >
    {eventCount}
  </AText>
);
