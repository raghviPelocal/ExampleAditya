import React, {createContext, useCallback, useEffect, useState} from 'react';
import {
  getStorageItems,
  MMKVTypeData,
  saveStorageItems,
  StorageKeys,
} from '@utils/storageUtil';

import themeColors, {ColorItem} from './themeColors';
import themeImages, {ImageItem} from './themeImages';

export enum ThemeType {
  DARK = 'DARK',
  LIGHT = 'LIGHT',
}

type ContextValue = {
  colors: ColorItem;
  theme: keyof typeof ThemeType;
  images: ImageItem;
  changeTheme: (theme: keyof typeof ThemeType) => void;

  /**
   * @param lightColor For LIGHT THEME
   * @param darkColor For DARK THEME
   */
  themeHelper: (lightColor: string, darkColor: string) => string;
};

const ThemeContext = createContext<ContextValue>({
  colors: themeColors().light,
  images: themeImages().light,
  theme: 'LIGHT',
  changeTheme: () => null,
  themeHelper: () => '',
});

const ThemeProvider = (children: Element) => {
  const [themeType, setThemeType] = useState<keyof typeof ThemeType>('LIGHT');
  const [colors, setColors] = useState<ColorItem>(themeColors().light);
  const [images, setImages] = useState<ImageItem>(themeImages().light);
  //const {getFirebaseAppConfig, firebaseAppConfig} =
  //  useFirebaseRemoteState.AppConfig();
  //const deviceTheme: ThemeType =
  //  Appearance.getColorScheme() === 'dark' ? ThemeType.DARK : ThemeType.LIGHT;

  const changeTheme = useCallback((theme: keyof typeof ThemeType) => {
    setThemeType(theme);
    saveStorageItems({key: StorageKeys.THEME, value: theme});
  }, []);

  const themeSetup = useCallback(() => {
    const savedTheme = getStorageItems({
      key: StorageKeys.THEME,
      typeData: MMKVTypeData.GET_STRING,
    });
    //const shouldAutoSetTheme =
    //  firebaseAppConfig?.isDarkmodeToggleEnabled &&
    //  firebaseAppConfig?.isDeviceThemeAutoDetectEnabled;
    if (savedTheme === null) {
      saveStorageItems({
        key: StorageKeys.THEME,
        value: ThemeType.LIGHT,
      });
    }
    const newTheme = (
      savedTheme === null
        ? /* shouldAutoSetTheme
          ? deviceTheme
          :  */
          ThemeType.LIGHT
        : savedTheme
    ) as keyof typeof ThemeType;
    changeTheme(newTheme);
  }, [
    changeTheme,
    // deviceTheme,
    //firebaseAppConfig?.isDarkmodeToggleEnabled,
    //firebaseAppConfig?.isDeviceThemeAutoDetectEnabled,
  ]);

  useEffect(() => {
    switch (themeType) {
      case 'LIGHT':
        setColors(themeColors().light);
        setImages(themeImages().light);
        break;
      case 'DARK':
        setColors(themeColors().dark);
        setImages(themeImages().dark);
        break;
      default:
        break;
    }
  }, [themeType]);

  const themeHelper = useCallback(
    (lightColor: any, darkColor: any) => {
      switch (themeType) {
        case 'LIGHT':
          return lightColor;

        default:
          return darkColor;
      }
    },
    [themeType],
  );

  useEffect(() => {
    //getFirebaseAppConfig();
    themeSetup();
  }, [/* getFirebaseAppConfig, */ themeSetup]);

  return (
    <ThemeContext.Provider
      value={{theme: themeType, colors, images, changeTheme, themeHelper}}
      {...children}
    />
  );
};

const useTheme = () => {
  return {...React.useContext(ThemeContext)};
};

export {useTheme, ThemeProvider};
