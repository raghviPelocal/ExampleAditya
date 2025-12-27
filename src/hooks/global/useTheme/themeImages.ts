export type ImageItem = {
  /*  home: {
    homeBG: ImageSourcePropType;
  }; */
  // bank: {
  //  background: ImageSourcePropType;
  //};
};

type ImageType = {
  light: ImageItem;
  dark: ImageItem;
};

const themeImages = () => {
  const images: ImageType = {
    light: {
      /*  home: {
        homeBG: bgMyBank,
      }, */
      //bell,
    },
    dark: {
      /*  home: {
        homeBG: bgMyBank,
      }, */
    },
  };
  return images;
};

export default themeImages;

//****** USAGES *******
//import {useTheme} from '@hooks/global/useTheme';
//const {colors, images: imagesTheme} = useTheme();
//<ImageBackground>
//source={resolveImageSource(imagesTheme.nbtXchange.landingBackground)}
//</ImageBackground>
