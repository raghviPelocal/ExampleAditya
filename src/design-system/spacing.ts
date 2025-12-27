import sizes from './sizes';

const spacing = {
  0: sizes.widthPercentageToDP('1%'),
  1: sizes.widthPercentageToDP('2%'),
  1.5: sizes.widthPercentageToDP('3%'),
  2: sizes.widthPercentageToDP('4%'),
  3: sizes.widthPercentageToDP('6%'),
  4: sizes.widthPercentageToDP('8%'),
  5: sizes.widthPercentageToDP('10%'),
  6: sizes.widthPercentageToDP('12%'),
  7: sizes.widthPercentageToDP('14%'),
  8: sizes.widthPercentageToDP('16%'),
  9: sizes.widthPercentageToDP('18%'),
  10: sizes.widthPercentageToDP('20%'),
  11: sizes.widthPercentageToDP('22%'),
  12: sizes.widthPercentageToDP('24%'),
  13: sizes.widthPercentageToDP('26%'),
  14: sizes.widthPercentageToDP('28%'),
  15: sizes.widthPercentageToDP('30%'),
  16: sizes.widthPercentageToDP('32%'),
  17: sizes.widthPercentageToDP('34%'),
  18: sizes.widthPercentageToDP('36%'),
  19: sizes.widthPercentageToDP('38%'),
  20: sizes.widthPercentageToDP('40%'),
} as const;

export default spacing;
