import {Dimensions, Platform, StatusBar} from 'react-native';

import {getModel} from 'react-native-device-info';

export function isIphoneX() {
  const dimen = Dimensions.get('window');
  /*
    Adding Dimension that were newly added with corresponding iPhone
    |       Model       | Width | Height |
    |  ---------------  |  ---  |   ---  |
    |   iPhone 14 Pro   |  393  |   852  |
    | iPhone 14 Pro Max |  430  |   932  |
  */

  const iPhoneWidth: Array<number> = [780, 812, 844, 896, 428, 393, 430];
  const iPhoneHeight: Array<number> = [780, 812, 844, 896, 926, 852, 932];

  return (
    (Platform.OS === 'ios' &&
      !Platform.isPad &&
      !Platform.isTV &&
      iPhoneWidth.includes(dimen.width)) || // iPhone width
    iPhoneHeight.includes(dimen.height) // iPhone height
  );
}

type styleParams<T> = {
  iPhoneStyleValue: T;
  iPhone14ProStyleValue: T;
  androidStyleValue: T;
  defaultStyleValue: T;
};

/*
  include :
  iPhone SE (2nd and 3rd gen)
  iPhone 6 series
  iPhone 7 series
  iPhone 8 series
  iPhone 10 series
  iPhone 11 series
  iPhone 12 series
  iPhone 13 series
   */
const iPhoneWidth: Array<number> = [375, 414, 780, 812, 844, 896, 428];
const iPhoneHeight: Array<number> = [667, 736, 780, 812, 844, 896, 926];

const iPhone14ProWidth: Array<number> = [393, 430];
const iPhone14ProHeight: Array<number> = [852, 932];

function isiPhone14ProDim(width: number, height: number) {
  return iPhone14ProHeight.includes(height) || iPhone14ProWidth.includes(width);
}

function isiPhoneDim(width: number, height: number) {
  return iPhoneWidth.includes(width) || iPhoneHeight.includes(height);
}

export const styleValueDeviceBased = <T>({
  iPhoneStyleValue,
  iPhone14ProStyleValue,
  androidStyleValue,
  defaultStyleValue,
}: styleParams<T>): T => {
  let iosValue: T = defaultStyleValue;
  const dimen = Dimensions.get('window');

  if (Platform.OS === 'ios' && !Platform.isPad && !Platform.isTV) {
    if (isiPhone14ProDim(dimen.width, dimen.height)) {
      iosValue = iPhone14ProStyleValue;
    } else if (isiPhoneDim(dimen.width, dimen.height)) {
      iosValue = iPhoneStyleValue;
    } else {
      // cover any iPhone devices which is not included in the Arrays
      iosValue = iPhoneStyleValue;
    }
  }

  if (!iosValue) {
    iosValue = defaultStyleValue;
  }

  return Platform.select({
    ios: iosValue,
    android: androidStyleValue,
    default: defaultStyleValue,
  });
};

export function ifIphoneX(iphoneXStyle, regularStyle) {
  if (isIphoneX()) {
    return iphoneXStyle;
  }
  return regularStyle;
}

export function getStatusBarHeight(safe = false) {
  const model = getModel();
  const osVersion = model.replace(/\D/g, '') ?? 0;
  return Platform.select({
    ios: ifIphoneX(safe ? (Number(osVersion) >= 12 ? 47 : 44) : 30, 20),
    android: StatusBar.currentHeight,
    default: 0,
  });
}

export function getBottomSpace() {
  return isIphoneX() ? 34 : 0;
}

export function isAndroid() {
  return Platform.OS === 'android' ? true : false;
}
