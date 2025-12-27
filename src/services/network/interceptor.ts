import axios, {
  AxiosError,
  AxiosResponse,
  InternalAxiosRequestConfig,
} from 'axios';
import {
  MMKVTypeData,
  StorageKeys,
  clearLoginMmkvData,
  getStorageItems,
} from '@utils/storageUtil';
import Config from 'react-native-config';
import store from '@services/redux/store';
import {setIsLoggedIn} from '@screens/HomeScreen/reduxEx/slice';
import {ToastError} from '@utils/ToastUtil';
import {Configs} from './Config';
// import {errorLog} from '@utils/LogUtils';
import {errorLog} from '@utils/LogUtils';
// import store from '@services/redux/store';
// import {setIsLoggedIn} from '@screens/HomeScreen/reduxEx/slice';

const TAG = 'NetworkOps: ';
//const unAuthRoutes: string[] = [Config.login.loginApi, Config.login.verifyOtp];

//const authTokenUrl: string[] = [
//  Config.home.getApplications,
////  Config.home.getProfile,
//];
const API_TIMEOUT = 30000;

const instance = axios.create({
  timeout: API_TIMEOUT,
  /* httpsAgent: {
    // Configure the `cert` property with your public key's hash
    pinning: {
      certs: [decodeThreeTimes(CERT)],
    },
  }, */
});

const exclusionUrlsForLogout = [
  // Configs.newLead.leadCount,
  Configs.user.getUserId,
  Configs.auth.getCarouselData,
];

const exclusionUrls = [
  Configs.rpOnboarding.eSign.getDocketInfo,
  Configs.user.getUserId,
  Configs.rpOnboarding.creditScore.getCreditScore,
];
const checkIfExistLogout = (key: string) => {
  let result = false;
  exclusionUrlsForLogout.forEach(item => {
    if (key.includes(item)) {
      result = true;
    }
  });
  return result;
};

const checkIfExist = (key: string) => {
  let result = false;
  exclusionUrls.forEach(item => {
    if (key.includes(item)) {
      result = true;
    }
  });
  return result;
};

instance.interceptors.response.use(
  response => response,
  async (error: AxiosError) => {
    errorLog(`API error \nCode:  ${error?.status}\nMessage: ${error?.message}`);
    if (error.response?.status === 401) {
      if (!checkIfExistLogout(error?.response?.config?.url ?? '')) {
        ToastError('Session timeout.');
        handleLogout();
      }
    }
    // if (error.response?.status === 400) {
    //   if (!checkIfExistLogout(error?.response?.config?.url ?? '')) {
    //     ToastError('Session timeout.');
    //     handleLogout();
    //   }
    // }
    if (error.response?.status === 400) {
      if (!checkIfExistLogout(error?.response?.config?.url ?? '')) {
        const errorData = error.response?.data as { message?: string }; // Cast to an object with an optional message
        const errorMessage = errorData?.message || 'Session timeout.';
        ToastError(errorMessage);
        
        if (errorMessage === 'Session timeout.') {
          handleLogout();
        }
      }
    }    
    
    else {
      if (!checkIfExist(error?.response?.config?.url ?? '')) {
        const errorMessage =
          (error.response?.data as any)?.message || 'Something Went Wrong !';
        ToastError(errorMessage);
      }
    }
    return Promise.reject(error);
  },
);
const handleLogout = () => {
  clearLoginMmkvData();
  setTimeout(() => {
    store.dispatch(setIsLoggedIn(false));
  }, 500);
};

instance.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    let newConfig = config;

    try {
      /* const authToken = getStorageItems({
        key: StorageKeys.AUTH_TOKEN,
        typeData: MMKVTypeData.GET_STRING,
      }); */
      const rpToken = getStorageItems({
        key: StorageKeys.RP_TOKEN,
        typeData: MMKVTypeData.GET_STRING,
      });

      const authToken = getStorageItems({
        key: StorageKeys.AUTH_TOKEN,
        typeData: MMKVTypeData.GET_STRING,
      });

      // const abhflToken = getStorageItems({
      //   key: StorageKeys.ABHFL_TOKEN,
      //   typeData: MMKVTypeData.GET_STRING,
      // });
      let finalToken = rpToken ? rpToken : authToken;
      //let token_ = finalToken ? `${finalToken}` : '';
      //if (newConfig.url?.includes('/auth/getpermissionlist')) {
      //  token_ = '';
      //}

      newConfig = {
        ...newConfig,
        // @ts-ignore
        headers: {
          ...newConfig.headers,
          // Authorization: '',
          Authorization: finalToken ? `Bearer ${finalToken}` : '',
          // abhfl_token: abhflToken,
        },
        //body: abhflToken,
        timeout: API_TIMEOUT,
      };
    } catch (e) {
      errorLog(TAG + `Error in interceptor request: ${(e as Error).message}`);
    }
    return newConfig;
  },
  error => {
    errorLog(TAG + `Error in interceptor request: ${(error as Error).message}`);
    return Promise.reject(error);
  },
);
if (Config.APP_CONFIG === 'prod' || Config.APP_CONFIG === 'stg') {
  //const en = decodeThreeTimes(EN);
  //const de = decodeThreeTimes(DE);
  //const iv = decodeThreeTimes(IV);

  // Request interceptor: Encrypt outgoing data before sending the request
  instance.interceptors.request.use(
    (config: InternalAxiosRequestConfig) => {
      if (config.data) {
        //config.data = {
        //  encryptData: encryptData(JSON.stringify(config.data), en, iv),
        //};
      }
      return config;
    },
    error => {
      return Promise.reject(error);
    },
  );

  // Response interceptor: Decrypt incoming data before handling the response
  instance.interceptors.response.use(
    (response: AxiosResponse) => {
      //if (response.data && response.data.encryptData) {
      //  response.data = JSON.parse(
      //    decryptData(response.data.encryptData, de, iv),
      //  );
      //}
      return response;
    },
    error => {
      return Promise.reject(error);
    },
  );
}

export const makeGetRequest = <T>(URL: string) => instance.get<T>(URL);
export const makePostRequest = <T>(URL: string, data = {}) =>
  instance.post<T>(URL, {...data});
export const makePutRequest = <T>(URL: string, data = {}) =>
  instance.put<T>(URL, {...data});
export const makePatchRequest = <T>(URL: string, data = {}) =>
  instance.patch<T>(URL, {...data});
export const makeDeleteRequest = <T>(URL: string) => instance.delete<T>(URL);
