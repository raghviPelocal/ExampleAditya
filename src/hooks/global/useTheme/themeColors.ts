export type ColorItem = {
  primary: {
    black: string;
    white: string;
    dividerGray: string;
    pinkRed: string;
    bluePurple: string;
    armyGreen: string;
    parrotGreen: string;
    buttonBlue: string;
    purple: string;
    darkBlue: string;
    lightgrey: string;
    lightBlue: string;
    red: string;
    lighterBlue: string;
    blackOpacity06: string;
    borderColor: string;
    textBlue: string;
    textGreen: string;
    buttonGreen: string;
    textGrey: string;
    textDarkGrey: string;
    borderGrey: string;
    fillGrey: string;
    darkGray: string;
    lightGray: string;
    cardGray: string;
    cardPink: string;
    greyD8: string;
    dangerRed: string;
    borderColorNew: string;
    headingNew: string;
    cardGrey: string;
    buttonPurple: string;
    buttonGreenNew: string;
    bottomTabRed: string;
    limeGreen: string;
    supportYellow: string;
    warmYellow: string;
    dividerRed: string;
    brownYellow: string;
    sanctionRed: string;
    grey6: string;
    buttonPurpleLight: string;
    transparent: string;
  };
};

type ColorType = {
  light: ColorItem;
  dark: ColorItem;
};

const themeColors = () => {
  const color: ColorType = {
    light: {
      primary: {
        black: '#000000',
        white: '#FFFFFF',
        dividerGray: '#8E8E8E',
        pinkRed: '#C7222A',
        bluePurple: '#381698',
        parrotGreen: '#10A453',
        armyGreen: '#166C20',
        buttonBlue: '#0F2A71',
        purple: '#7116B9',
        darkBlue: '#092245',
        lightgrey: '#C8C8C8',
        lightBlue: '#0BB1E5',
        red: '#BF1010',
        lighterBlue: '#CEE2E9',
        blackOpacity06: 'rgba(0,0,0,0.6)',
        borderColor: '#B8B8B8',
        textBlue: '#167388',
        textGreen: '#47C51B',
        buttonGreen: '#1CB75A',
        textGrey: '#989898',
        textDarkGrey: '#878A99',
        borderGrey: '#B8B8B8',
        fillGrey: '#D9D9D9',
        darkGray: '#9C9C9C',
        lightGray: '#D3D1D1',
        cardGray: '#F8F8F8',
        cardPink: 'rgba(191, 16, 16, 0.05)',
        greyD8: '#D4D4D4',
        dangerRed: '#F06548',
        borderColorNew: '#DCDDDE',
        headingNew: '#231F20',
        cardGrey: 'rgba(217, 217, 217, 0.25)',
        buttonPurple: '#7C2279',
        buttonGreenNew: '#70B865',
        bottomTabRed: '#9B0F21',
        limeGreen: '#BDD753',
        supportYellow: '#FAA61A',
        warmYellow: '#FFD65C',
        dividerRed: '#920B1D',
        brownYellow: '#A07914',
        sanctionRed: '#A11A17',
        grey6: '#6C6464',
        buttonPurpleLight: 'rgba(124, 34, 121, 0.25)',
        transparent: 'rgba(52, 52, 52, 0.1)',
      },
    },
    dark: {
      primary: {
        black: '#000000',
        white: '#FFFFFF',
        dividerGray: '#8E8E8E',
        pinkRed: '#C7222A',
        bluePurple: '#381698',
        parrotGreen: '#10A453',
        armyGreen: '#166C20',
        buttonBlue: '#0F2A71',
        purple: '#7116B9',
        darkBlue: '#092245',
        lightgrey: '#C8C8C8',
        lightBlue: '#0BB1E5',
        red: '#BF1010',
        lighterBlue: '#CEE2E9',
        blackOpacity06: 'rgba(0,0,0,0.6)',
        borderColor: '#B8B8B8',
        textBlue: '#167388',
        textGreen: '#47C51B',
        buttonGreen: '#1CB75A',
        textGrey: '#989898',
        textDarkGrey: '#878A99',
        borderGrey: '#B8B8B8',
        fillGrey: '#D9D9D9',
        darkGray: '#9C9C9C',
        lightGray: '#D3D1D1',
        cardGray: '#F8F8F8',
        cardPink: 'rgba(191, 16, 16, 0.05)',
        greyD8: '#D4D4D4',
        dangerRed: '#F06548',
        borderColorNew: '#DCDDDE',
        headingNew: '#231F20',
        cardGrey: 'rgba(217, 217, 217, 0.25)',
        buttonPurple: '#7C2279',
        buttonGreenNew: '#70B865',
        bottomTabRed: '#9B0F21',
        limeGreen: '#BDD753',
        supportYellow: '#FAA61A',
        warmYellow: '#FFD65C',
        dividerRed: '#920B1D',
        brownYellow: '#A07914',
        sanctionRed: '#A11A17',
        grey6: '#6C6464',
        buttonPurpleLight: 'rgba(124, 34, 121, 0.25)',
        transparent: 'rgba(52, 52, 52, 0.1)',
      },
    },
  };
  return color;
};

export default themeColors;

//****** USAGES *******
//import {useTheme} from '@hooks/global/useTheme';
//const {colors, images: imagesTheme} = useTheme();
//<SvgIcon.BackArrow
//   fill={colors.primary.black}
//   width={BACK_DIMENSIONS}
//   height={BACK_DIMENSIONS}
///>
