import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { Box } from '../../components/Box';

const styles = {
  minWidth: 80,
  height: 80,
  padding: 8,
  marginRight: 24,
  marginBottom: 24,
  alignItems: 'center',
  justifyContent: 'center',
  color: 'black'
};

const backgroundColors = [
  'bg_color_1',
  'bg_color_2',
  'bg_color_3',
  'bg_color_4',
  'bg_color_5',
  'bg_color_6',
  'bg_color_7',
  'bg_color_8'
];

const bodyColors = ['body_color_1', 'body_color_2', 'body_color_3'];

const lineColors = [
  'line_color_1',
  'line_color_2',
  'line_color_3',
  'line_color_4',
  'line_color_5'
];

const sportLineColors = [
  'line_border',
  'line_accent_color',
  'line_accent_color_1',
  'line_bg_1',
  'line_bg_2',
  'line_bg_3',
  'line_bg_4',
  'line_bg_5',
  'line_bg_6',
  'line_bg_7',
  'line_txt_1',
  'line_txt_2',
  'line_txt_3',
  'line_txt_4',
  'line_txt_5',
  'line_group_color_1',
  'line_group_color_2',
  'line_group_color_3',
  'line_infotxt_5',
  'line_skeleton_1',
  'line_skeleton_2',
  'line_header_txt',
  'line_subheader_txt'
];

const sportMenuColors = [
  'sm_bg_color_1',
  'sm_bg_color_2',
  'sm_bg_color_3',
  'sm_bg_color_4',
  'sm_bg_color_5',
  'sm_txt_color_1',
  'sm_txt_color_2',
  'sm_txt_color_3',
  'sm_txt_color_4',
  'sm_txt_color_5',
  'sm_line',
  'sm_accent_color_1',
  'sm_accent_color_2',
  'sm_accent_color_3'
];

const betslipColors = [
  'betslip_bg_color_1',
  'betslip_bg_color_2',
  'betslip_bg_color_3',
  'betslip_bg_color_4',
  'betslip_bg_color_5',
  'betslip_accent_color_1',
  'betslip_accent_color_2',
  'betslip_accent_color_3',
  'betslip_line_1',
  'betslip_line_2',
  'betslip_txt_color_1',
  'betslip_txt_color_2',
  'betslip_txt_color_3',
  'betslip_txt_color_4',
  'betslip_txt_color_5'
];

const teaserColors = [
  'teaser_bg_color',
  'teaser_outcome_btn_bg',
  'teaser_outcome_btn_bg_active',
  'teaser_outcome_btn_bg_hover',
  'teaser_outcome_btn_border',
  'teaser_outcome_btn_txt',
  'teaser_outcome_btn_txt_active',
  'teaser_outcome_btn_txt_hover',
  'teaser_txt_1',
  'teaser_txt_2'
];

const searchColors = [
  'search_bg_header_color',
  'search_bg_input_color',
  'search_bg_result_color',
  'search_bg_result_color_hover',
  'search_txt_input',
  'search_txt_placeholder',
  'search_txt_result_1',
  'search_txt_result_2',
  'search_txt_result_accent',
  'search_txt_title',
  'search_line_divider',
  'search_underline'
];

const personalOfficeColors = [
  'po_accent_color_1',
  'po_accent_color_2',
  'po_bg_body',
  'po_bg_card',
  'po_bg_color_1',
  'po_bg_color_2',
  'po_bg_color_3',
  'po_bg_color_4',
  'po_bg_color_5',
  'po_bg_menu_1',
  'po_bg_menu_2',
  'po_bg_menu_3',
  'po_header_txt_color_1',
  'po_subheader_txt_color_1',
  'po_line_1',
  'po_menutxt_color_1',
  'po_menutxt_color_2',
  'po_menutxt_color_3',
  'po_menutxt_color_4',
  'po_menutxt_color_5',
  'po_txt_color_1',
  'po_txt_color_2',
  'po_txt_color_3'
];

const headerColors = [
  'header_bg_color_1',
  'header_bg_color_2',
  'header_txt_1',
  'header_txt_2',
  'header_accent_color_1',
  'header_accent_color_2',
  'header_accent_color_3'
];

const footerColors = [
  'footer_bg_color_1',
  'footer_bg_color_2',
  'footer_bg_color_3',
  'footer_bg_color_4',
  'footer_txt_1',
  'footer_txt_2',
  'footer_icon_color_1',
  'footer_icon_color_2'
];

const inputColors = [
  'input_bg_color_1',
  'input_bg_color_2',
  'input_border_color_1',
  'input_border_focus_1',
  'input_border_error_1',
  'input_border_success_1',
  'input_txt_placeholder',
  'input_txt',
  'input_error_txt',
  'input_help_txt',
  'input_label_txt',
  'input_dropdown_accent_color',
  'input_dropdown_bg',
  'input_dropdown_border',
  'input_dropdown_txt_1',
  'input_dropdown_txt_2'
];

const btnPrimaryColors = [
  'btn_primary_bg_color_1',
  'btn_primary_bg_color_2',
  'btn_primary_bg_color_3',
  'btn_primary_bg_color_4',
  'btn_primary_bg_hover_1',
  'btn_primary_bg_hover_2',
  'btn_primary_bg_hover_3',
  'btn_primary_bg_hover_4',
  'btn_primary_txt_color_1',
  'btn_primary_txt_color_2',
  'btn_primary_txt_color_3',
  'btn_primary_txt_color_4',
  'btn_primary_txt_hover_1',
  'btn_primary_txt_hover_2',
  'btn_primary_txt_hover_3',
  'btn_primary_txt_hover_4'
];

const btnSecondaryColors = [
  'btn_secondary_color_1',
  'btn_secondary_color_2',
  'btn_secondary_color_3',
  'btn_secondary_color_4',
  'btn_secondary_hover_1',
  'btn_secondary_hover_2',
  'btn_secondary_hover_3',
  'btn_secondary_hover_4',
  'btn_secondary_strk'
];

const btnTertiaryColors = [
  'btn_tertiary_bg',
  'btn_tertiary_color_1',
  'btn_tertiary_color_2',
  'btn_tertiary_color_3',
  'btn_tertiary_color_4',
  'btn_tertiary_txt_hover',
  'btn_tertiary_strk'
];

const btnQuaternaryColors = [
  'btn_quaternary_color_1',
  'btn_quaternary_color_2',
  'btn_quaternary_color_3',
  'btn_quaternary_color_4',
  'btn_quaternary_hover_1',
  'btn_quaternary_hover_2',
  'btn_quaternary_hover_3',
  'btn_quaternary_hover_4'
];

const btnQuinaryColors = [
  'btn_quinary_color',
  'btn_quinary_txt_hover_1',
  'btn_quinary_txt_hover_2',
  'btn_quinary_txt_hover_3',
  'btn_quinary_txt_hover_4'
];

const btnCrossectionColors = [
  'btn_crossection_accent_color',
  'btn_crossection_bg_color',
  'btn_crossection_line_color',
  'btn_crossection_txt_color_1',
  'btn_crossection_txt_color_2'
];

const lineTypographyColors = [
  'txt_color_1',
  'txt_color_2',
  'txt_color_3',
  'txt_color_4',
  'txt_color_5',
  'txt_color_6',
  'txt_color_7',
  'txt_color_error'
];

const stateColors = [
  'state_error',
  'state_info',
  'state_success',
  'state_favorite',
  'state_odd_down',
  'state_odd_up',
  'state_warning'
];

const accentColors = [
  'accent_color_1',
  'accent_color_2',
  'accent_color_3',
  'accent_color_4',
  'accent_color_5',
  'accent_color_6'
];

const outcomeButtonsColors = [
  'outcome_btn_bg',
  'outcome_btn_bg2',
  'outcome_btn_bg_hover',
  'outcome_btn_bg_active',
  'outcome_btn_border',
  'outcome_btn_border2',
  'outcome_btn_txt',
  'outcome_btn_txt_hover',
  'outcome_btn_txt_active',
  'outcome_btn_txt_non-active',
  'outcome_btn_txt_non-active2'
];

type StoryArgs = {
  colors: string[];
};

const getColors = (args: StoryArgs) => (
  <Box direction="row" wrap={true}>
    {args.colors.map((color) => (
      <Box
        key={color}
        style={{
          ...styles,
          backgroundColor: `var(--${color})`
        }}
      >
        {color}
      </Box>
    ))}
  </Box>
);

const meta: Meta<typeof getColors> = {
  title: 'Design System 2.0 / Other / Palette',
  component: getColors,
  tags: ['autodocs']
};

export default meta;
type Story = StoryObj<typeof meta>;

export const BackgroundColors: Story = {
  args: { colors: backgroundColors },
  render: (args) => getColors(args)
};

export const LineColors: Story = {
  args: { colors: lineColors },
  render: (args) => getColors(args)
};

export const SportLineColors: Story = {
  args: { colors: sportLineColors },
  render: (args) => getColors(args)
};

export const SportMenuColors: Story = {
  args: { colors: sportMenuColors },
  render: (args) => getColors(args)
};

export const BetslipColors: Story = {
  args: { colors: betslipColors },
  render: (args) => getColors(args)
};

export const HeaderColors: Story = {
  args: { colors: headerColors },
  render: (args) => getColors(args)
};

export const FooterColors: Story = {
  args: { colors: footerColors },
  render: (args) => getColors(args)
};

export const ButtonPrimaryColors: Story = {
  args: { colors: btnPrimaryColors },
  render: (args) => getColors(args)
};

export const ButtonSecondaryColors: Story = {
  args: { colors: btnSecondaryColors },
  render: (args) => getColors(args)
};

export const ButtonTertiaryColors: Story = {
  args: { colors: btnTertiaryColors },
  render: (args) => getColors(args)
};

export const ButtonQuaternaryColors: Story = {
  args: { colors: btnQuaternaryColors },
  render: (args) => getColors(args)
};

export const ButtonQuinaryColors: Story = {
  args: { colors: btnQuinaryColors },
  render: (args) => getColors(args)
};

export const ButtonCrossectionColors: Story = {
  args: { colors: btnCrossectionColors },
  render: (args) => getColors(args)
};

export const LineTypographyColors: Story = {
  args: { colors: lineTypographyColors },
  render: (args) => getColors(args)
};

export const InputColors: Story = {
  args: { colors: inputColors },
  render: (args) => getColors(args)
};

export const StateColors: Story = {
  args: { colors: stateColors },
  render: (args) => getColors(args)
};

export const AccentColors: Story = {
  args: { colors: accentColors },
  render: (args) => getColors(args)
};

export const OutcomeButtonColors: Story = {
  args: { colors: outcomeButtonsColors },
  render: (args) => getColors(args)
};

export const BodyColors: Story = {
  args: { colors: bodyColors },
  render: (args) => getColors(args)
};

export const TeaserColors: Story = {
  args: { colors: teaserColors },
  render: (args) => getColors(args)
};

export const SearchColors: Story = {
  args: { colors: searchColors },
  render: (args) => getColors(args)
};

export const PersonalOfficeColors: Story = {
  args: { colors: personalOfficeColors },
  render: (args) => getColors(args)
};
