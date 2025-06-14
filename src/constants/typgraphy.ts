import FONTS from './fonts';

type TFontWeight =
  | '100'
  | '200'
  | '300'
  | '400'
  | '500'
  | '600'
  | '700'
  | '800'
  | '900'
  | 'normal'
  | 'bold';

const TYPOGRAPHY = {
  heading: {
    fontSize: 24,
    fontFamily: FONTS.medium,
    fontWeight: '500' as TFontWeight,
  },
  heading1: {
    fontSize: 16,
    fontFamily: FONTS.medium,
    fontWeight: '500' as TFontWeight,
  },
  heading2: {
    fontSize: 20,
    fontFamily: FONTS.semiBold,
    fontWeight: '600' as TFontWeight,
  },
  heading3: {
    fontSize: 16,
    fontFamily: FONTS.semiBold,
    fontWeight: '600' as TFontWeight,
  },
  heading4: {
    fontSize: 14,
    fontFamily: FONTS.medium,
    fontWeight: '500' as TFontWeight,
  },
  heading5: {
    fontSize: 14,
    fontFamily: FONTS.semiBold,
    fontWeight: '600' as TFontWeight,
  },
  subheading: {
    fontSize: 12,
    fontFamily: FONTS.normal,
    fontWeight: '400' as TFontWeight,
  },
  subheading1: {
    fontSize: 14,
    fontFamily: FONTS.normal,
    fontWeight: '400' as TFontWeight,
  },
  subheading2: {
    fontSize: 10,
    fontFamily: FONTS.medium,
    fontWeight: '500' as TFontWeight,
  },
};

export default TYPOGRAPHY;
