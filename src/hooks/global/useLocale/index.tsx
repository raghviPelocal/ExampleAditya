import React from 'react';
import {useEffect} from 'react';
import {useCallback} from 'react';
import {useState} from 'react';
import {createContext} from 'react';

import {
  getStorageItems,
  MMKVTypeData,
  saveStorageItems,
  StorageKeys,
} from '@utils/storageUtil';

import en from '../../../locales/en.json';
import i18n from 'i18n-js';

type ContextValue = {
  locale: 'en' | 'hi';
  changeLocale: (newLocale: 'en' | 'hi') => void;
  getLocale: (idData: any, enData: any) => any;
};

const I18nContext = createContext({
  locale: i18n.locale,
} as ContextValue);
I18nContext.displayName = 'I18nContext';

const I18nProvider = (children: Element) => {
  const [locale, setLocale] = useState(i18n.locale);
  //const {getFirebaseRemoteConfigData} = useFirebaseRemoteConfig();
  //const [concatId, setConcatId] = useState(id);

  //const [concatEn, setConcatEn] = useState(en);
  //const [concatId, setConcatId] = useState(en);

  const localeSetup = useCallback(() => {
    i18n.defaultLocale = 'en';
    i18n.fallbacks = true;
    i18n.translations = {
      en: en,
      hi: en,
    };
    // Based on user requirement, make id as default locale
    const defaultLocale = 'en';
    const savedLocale = getStorageItems({
      key: StorageKeys.LOCALE,
      typeData: MMKVTypeData.GET_STRING,
    });
    if (savedLocale === null) {
      saveStorageItems({key: StorageKeys.LOCALE, value: defaultLocale});
    }
    const newLocale = !savedLocale ? defaultLocale : savedLocale;
    setLocale(newLocale);
    i18n.locale = !savedLocale ? defaultLocale : savedLocale;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [en]);

  const changeLocale = useCallback((newLocale: 'en' | 'hi') => {
    i18n.locale = newLocale;
    setLocale(i18n.locale);
    saveStorageItems({key: StorageKeys.LOCALE, value: i18n.locale});
  }, []);

  const getLocale = useCallback((idData, enData) => {
    if (i18n.locale === 'hi') {
      return idData;
    } else {
      return enData;
    }
  }, []);

  useEffect(() => {
    localeSetup();
  }, [localeSetup]);

  return (
    <I18nContext.Provider
      value={{locale: locale as 'en' | 'hi', changeLocale, getLocale}}
      {...children}
    />
  );
};

const translate = (
  scope: i18n.Scope,
  options?: i18n.TranslateOptions | undefined,
) => {
  return i18n.t(scope, options);
};

const useLocale = () => {
  return {...React.useContext(I18nContext), translate};
};

export {useLocale, I18nProvider};
