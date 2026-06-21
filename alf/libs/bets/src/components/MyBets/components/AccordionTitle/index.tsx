import { AText, Box } from '@alf/uikit';

type AccordionTitleProps = {
  title: string;
  subTitle: string;
};

export const AccordionTitle = ({ title, subTitle }: AccordionTitleProps) => (
  <Box direction="column">
    <Box bottom="xs">
      <AText size="m" breed="BU" color="betslip_txt_color_5">
        {title}
      </AText>
    </Box>
    <AText size="s" breed="R" color="betslip_txt_color_4">
      {subTitle}
    </AText>
  </Box>
);
