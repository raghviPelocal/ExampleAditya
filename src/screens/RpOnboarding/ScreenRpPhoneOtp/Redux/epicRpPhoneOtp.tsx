import {
  Observable,
  catchError,
  debounceTime,
  filter,
  from,
  map,
  mergeMap,
  of,
  takeUntil,
} from 'rxjs';

import {makePostRequest} from '@services/network/interceptor';
import {Configs} from '@services/network/Config';
import {
  RpPhoneOtpActions,
  errorRefreshingRpCaptcha,
  errorResendingRpOtp,
  errorVerifyingRpOtp,
  refreshRpCaptcha,
  refreshRpCaptchaSuccess,
  resendRpOtp,
  resendRpOtpSuccess,
  verifiedRpOtp,
  verifyRpOtp,
} from './sliceRpPhoneOtp';
import {
  RefreshCaptchaResponse,
  RpPhoneOtpRequest,
  RpPhoneOtpVerifyResponse,
  RpPhoneResendOtpRequest,
  RpRefreshCaptchaRequest,
} from '../Constants/constants';
import {StorageKeys, saveStorageItems} from '@utils/storageUtil';
import Config from 'react-native-config';
import {OtpResponse} from '@screens/RpOnboarding/ScreenRpPhoneVerification/Constants/constants';
import {setCaptchaImage} from '@screens/RpOnboarding/ScreenRpPhoneVerification/Redux/slicePhoneVerification';

async function _verifyRpPhoneOtp(
  data: RpPhoneOtpRequest,
): Promise<RpPhoneOtpVerifyResponse> {
  const url = `${Configs.rpOnboarding.mobile.verifyOtp}`;
  const {mobile, otp, captcha} = data;
  const body = {
    mobile: mobile,
    otp: otp,
    captcha: captcha,
  };
  const config = Config.APP_CONFIG;

  const result = await makePostRequest<RpPhoneOtpVerifyResponse>(url, body);
  if (result?.data?.data?.status) {
    if (config === 'dev') {
      saveStorageItems({
        key: StorageKeys.LOGIN_TYPE,
        value: 'prt',
      });
      saveStorageItems({
        key: StorageKeys.AUTH_TOKEN,
        value: result?.data?.data?.userData?.token ?? '',
      });
    }
    saveStorageItems({
      key: StorageKeys.RP_TOKEN,
      value: result?.data?.data?.userData?.token ?? '',
    });
  }
  return result.data;
}

export const epicVerifyRpPhoneOtp = (action$: Observable<RpPhoneOtpActions>) =>
  action$.pipe(
    filter(verifyRpOtp.match),
    debounceTime(250),
    map(x => x.payload),
    mergeMap(data => {
      return from(_verifyRpPhoneOtp(data)).pipe(
        mergeMap((res: RpPhoneOtpVerifyResponse) => {
          if (res?.statusCode === 200) {
            saveStorageItems({
              key: StorageKeys.USER_ID,
              value: res?.data?.userInfo?.id ?? '',
            });
            return of(verifiedRpOtp(res));
          }
          return of(errorVerifyingRpOtp(res));
        }),
        takeUntil(action$.pipe(filter(verifyRpOtp.match))),
        catchError((error: RpPhoneOtpVerifyResponse) => {
          return of(errorVerifyingRpOtp(error));
        }),
      );
    }),
  );

async function _resendOtp(
  mobile: RpPhoneResendOtpRequest,
): Promise<OtpResponse> {
  const url = `${Configs.rpOnboarding.mobile.resendOtp}`;
  const body = {
    mobile: mobile,
  };
  const result = await makePostRequest<OtpResponse>(url, body);
  return result.data;
}

export const epicResendOtp = (action$: Observable<RpPhoneOtpActions>) =>
  action$.pipe(
    filter(resendRpOtp.match),
    debounceTime(250),
    map(x => x.payload),
    mergeMap(mobile => {
      return from(_resendOtp(mobile)).pipe(
        mergeMap((res: OtpResponse) => {
          if (res?.statusCode === 200) {
            return of(resendRpOtpSuccess(res));
          }
          return of(errorResendingRpOtp(res));
        }),
        takeUntil(action$.pipe(filter(resendRpOtp.match))),
        catchError((error: OtpResponse) => {
          return of(errorResendingRpOtp(error));
        }),
      );
    }),
  );

async function _refreshCaptcha(
  mobile: RpRefreshCaptchaRequest,
): Promise<RefreshCaptchaResponse> {
  const url = `${Configs.rpOnboarding.mobile.refreshCaptcha}`;
  const body = {
    mobile_no: mobile,
  };
  const result = await makePostRequest<OtpResponse>(url, body);
  return result.data;
}

export const epicRefreshCaptcha = (action$: Observable<RpPhoneOtpActions>) =>
  action$.pipe(
    filter(refreshRpCaptcha.match),
    debounceTime(250),
    map(x => x.payload),
    mergeMap(mobile => {
      return from(_refreshCaptcha(mobile)).pipe(
        mergeMap((res: RefreshCaptchaResponse) => {
          if (res?.statusCode === 200) {
            return of(
              refreshRpCaptchaSuccess(res),
              setCaptchaImage(res?.data?.captcha_image),
            );
          }
          return of(errorRefreshingRpCaptcha(res));
        }),
        takeUntil(action$.pipe(filter(refreshRpCaptcha.match))),
        catchError((error: OtpResponse) => {
          return of(errorRefreshingRpCaptcha(error));
        }),
      );
    }),
  );
