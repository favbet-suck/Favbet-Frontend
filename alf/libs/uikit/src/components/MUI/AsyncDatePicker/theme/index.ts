/* eslint-disable @typescript-eslint/ban-ts-comment */
import { CSSProperties } from 'react';
import { createTheme } from '@mui/material';
import { COLOR_SCHEME } from '../../../../constants';

export type CalendarButtonsConfig = {
  fontStyle?: CSSProperties['fontStyle'];
  fontSize?: CSSProperties['fontSize'];
  borderRadius?: CSSProperties['borderRadius'];
  firstButtonColor?: string;
  generalButtonColor?: string;
  generalButtonBackgroundColor?: string;
};
interface CustomThemeProps {
  intentType?: string;
  direction: 'rtl' | 'ltr';
  calendarButtonsConfig?: CalendarButtonsConfig;
}
const lineHeightNormal =
  'var(--b-line-height-normal)' as CSSProperties['lineHeight'];

export default ({
  intentType,
  direction,
  calendarButtonsConfig
}: CustomThemeProps) => {
  const {
    fontStyle,
    fontSize = '14px',
    borderRadius,
    firstButtonColor = 'var(--btn_quaternary_color_4)',
    generalButtonColor = 'var(--btn_primary_txt_color_3)',
    generalButtonBackgroundColor = 'var(--btn_primary_bg_color_3)'
  } = calendarButtonsConfig || {};

  return createTheme({
    direction,
    components: {
      MuiPaper: {
        styleOverrides: {
          rounded: {
            borderTopLeftRadius: 'var(--date-picker-modal-border-radius, 0)',
            borderBottomLeftRadius:
              'var(--date-picker-modal-border-radius, 2px)',
            borderBottomRightRadius:
              'var(--date-picker-modal-border-radius, 2px)',
            borderTopRightRadius: 'var(--date-picker-modal-border-radius, 0)'
          },
          root: {
            maxWidth: '100%',
            boxShadow: 'var(--date-picker-modal-shadow)'
          }
        }
      },
      // @ts-expect-error
      MuiPickersLayout: {
        styleOverrides: {
          root: {
            backgroundColor: 'var(--bg_color_7)',
            gridAutoColumns: 'auto',
            fontFamily: 'var(--fontFamily)'
          },
          contentWrapper: {
            alignItems: 'center',
            gridColumn: 1
          }
        }
      },
      MuiDateCalendar: {
        styleOverrides: {
          root: {
            margin: 0,
            maxHeight: 305,
            '& > div': {
              height: '100%'
            }
          },
          viewTransitionContainer: {
            display: 'flex',
            height: '100%',
            justifyContent: 'center',
            '& > div': {
              height: '100%'
            }
          }
        }
      },
      MuiPickersFadeTransitionGroup: {
        styleOverrides: {
          root: {
            '& > div': {
              display: 'flex',
              justifyContent: 'center',
              width: '100%'
            }
          }
        }
      },
      MuiMonthCalendar: {
        styleOverrides: {
          root: {
            height: '100%'
          }
        }
      },
      MuiButtonBase: {},
      MuiYearCalendar: {
        styleOverrides: {
          root: {
            flexDirection: 'column',
            flexWrap: 'nowrap',
            maxHeight: '100%',
            width: '100%'
          }
        }
      },
      MuiPickersYear: {
        styleOverrides: {
          root: {
            flexBasis: 'unset'
          }
        }
      },
      MuiPickersCalendarHeader: {
        styleOverrides: {
          switchHeader: {
            color: 'var(--bg_color_1)',
            textTransform: 'uppercase'
          },
          iconButton: {
            color: 'var(--accent_color_1)',
            backgroundColor: 'var(--bg_color_7)'
          },
          dayLabel: {
            textTransform: 'uppercase',
            color: 'var(--txt_color_7)',
            opacity: '0.5'
          },
          transitionContainer: {
            color: 'var(--txt_color_3)'
          }
        }
      },
      MuiDayCalendar: {
        styleOverrides: {
          monthContainer: {
            marginTop: 'var(--b-spacing-s)'
          },
          weekDayLabel: {
            color:
              'var(--date-picker-modal-calendar-weekly-color, var(--txt_color_7))',
            height: 'auto',
            margin: '0 2px',
            opacity: '0.5',
            textTransform: 'uppercase'
          },
          weekContainer: {
            margin: 0
          }
        }
      },
      MuiPickersDay: {
        styleOverrides: {
          root: {
            color:
              'var(--date-picker-modal-calendar-day-picker-color, var(--txt_color_3))',
            fontSize: '0.875rem',

            '&.Mui-selected, &:focus': {
              color: 'var(--bg_color_7)',
              backgroundColor: 'var(--accent_color_3)',
              fontWeight: 400,
              '&:hover, &:focus': {
                backgroundColor: 'var(--accent_color_3)'
              }
            },
            '&.Mui-disabled': {
              color: 'var(--txt_color_3) !important',
              opacity: 0.4
            }
          },

          today: {
            color: 'var(--accent_color_3)',
            '&:not(.Mui-selected)': {
              border: 'none'
            }
          }
        }
      },
      MuiInputBase: {
        styleOverrides: {
          root: {
            border:
              intentType === COLOR_SCHEME.SECONDARY
                ? 'var(--b-control-border-width, var(--b-border-width-xs)) solid var(--input_02_border_color_1)'
                : 'var(--b-control-border-width, var(--b-border-width-xs)) solid var(--input_border_color_1)',
            borderRadius:
              'var(--data-picker-border-radius-custom, var(--b-border-radius-m))'
          }
        }
      },
      MuiInput: {
        styleOverrides: {
          underline: {
            '&:before': {
              display: 'none'
            },
            '&:after': {
              display: 'none'
            },
            paddingLeft: '8px',
            paddingTop: '0px',
            paddingBottom: '0px',
            fontFamily: 'var(--b-font-family-base)',
            fontWeight: 400,
            lineHeight: lineHeightNormal
          }
        }
      },
      MuiIconButton: {
        styleOverrides: {
          root: {
            '&:hover': {
              backgroundColor: 'inherit'
            },
            '&.Mui-disabled': {
              color: 'var(--accent_color_1)',
              opacity: '0.5'
            },
            paddingRight: '8px'
          }
        }
      },
      MuiButton: {
        styleOverrides: {
          root: {
            fontFamily: 'var(--fontFamily)'
          },
          textPrimary: {
            '&:first-of-type': {
              backgroundColor: 'inherit',
              color: firstButtonColor,
              '&:hover': {
                backgroundColor: 'inherit'
              }
            },
            backgroundColor: generalButtonBackgroundColor,
            color: generalButtonColor,
            minWidth: '50px',
            height: '36px',
            fontWeight: 'bold',
            fontSize,
            ...(borderRadius ? { borderRadius } : {}),
            ...(fontStyle ? { fontStyle } : {}),
            '&:hover': {
              backgroundColor: generalButtonBackgroundColor,
              opacity: '0.7'
            }
          }
        }
      },
      MuiTypography: {
        styleOverrides: {
          root: {
            ...(direction === 'rtl' ? { lineHeight: '1.75 !important' } : {})
          }
        }
      },
      MuiFormHelperText: {
        styleOverrides: {
          root: {
            '&.Mui-error': {
              display: 'none'
            }
          }
        }
      }
    }
  });
};
