import {MMKV} from 'react-native-mmkv';
import {getDeviceId} from '../DeviceInfo';
import store from '@services/redux/store';
import { setIsLoggedIn } from '@screens/HomeScreen/reduxEx/slice';

const storage = new MMKV({
  id: `user-${getDeviceId()}-storage`,
  encryptionKey: getDeviceId(),
});

enum StorageKeys {
  LOCALE = 'locale',
  THEME = 'theme',
  AUTH_TOKEN = 'auth_token',
  RP_TOKEN = 'token',
  LOGIN_CODE = 'login_code',
  USER_ID = 'user_id',
  LOGIN_TYPE = 'login_type',
  ABHFL_TOKEN = 'ABHFL_TOKEN',
}

enum MMKVTypeData {
  GET_STRING = 'getString',
  GET_NUMBER = 'getNumber',
  GET_BOOLEAN = 'getBoolean',
  GET_OBJECT = 'getOject',
}

const saveStorageItems = ({
  key = '',
  value = '',
}: {
  key: string;
  value: string | object | boolean | number;
}) => {
  if (typeof value === 'object') {
    storage.set(key, JSON.stringify(value));
    return;
  }

  storage.set(key, value);
};

const getStorageItems = ({
  key = '',
  typeData = '',
  isObject = false,
}: {
  key: string;
  typeData: MMKVTypeData | string;
  isObject?: boolean;
}) => {
  if (!typeData) {
    return;
  }

  const rawData = storage[typeData](key);

  if (!rawData) {
    return null;
  }

  if (isObject) {
    const objData = JSON.parse(rawData);
    return objData;
  }
  return rawData;
};

const deleteStorageItems = (key: string) => {
  storage.delete(key);
};
const clearStorageItems = () => {
  storage.clearAll();
};

// TODO: Remove `hasMigratedFromAsyncStorage` after a while (when everyone has migrated)
const hasMigratedFromAsyncStorage = storage.getBoolean(
  'hasMigratedFromAsyncStorage',
);

const clearLoginMmkvData = () => {
  saveStorageItems({key: StorageKeys.RP_TOKEN, value: ''});
  saveStorageItems({key: StorageKeys.AUTH_TOKEN, value: ''});
  saveStorageItems({key: StorageKeys.LOGIN_TYPE, value: ''});
  // saveStorageItems({key: StorageKeys.ABHFL_TOKEN, value: ''});
  // store.dispatch(setIsLoggedIn(false));
};

export {
  StorageKeys,
  saveStorageItems,
  getStorageItems,
  deleteStorageItems,
  MMKVTypeData,
  hasMigratedFromAsyncStorage,
  clearStorageItems,
  clearLoginMmkvData,
};
