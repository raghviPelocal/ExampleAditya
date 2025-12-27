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
  CEPhoneOtpRequest,
  CEPhoneOtpVerifyResponse,
  CEPhoneResendOtpRequest,
} from '../Constants/constants';
import {
  CEPhoneOtpActions,
  errorResendingCeOtp,
  errorVerifyingCeOtp,
  resendCeOtp,
  resendCeOtpSuccess,
  setCECibilScore,
  setCECompletedSteps,
  setCEEmail,
  setCEMobileNo,
  setCELeadDataId,
  verifiedCeOtp,
  verifyCeOtp,
} from './sliceCEPhoneOtp';
import {CEOtpResponse} from '@screens/CheckEligibility/MobileScreen/Constants/constants';

async function _verifyCEPhoneOtp(
  data: CEPhoneOtpRequest,
): Promise<CEPhoneOtpVerifyResponse> {
  const url = `${Configs.checkEligibility.mobile.verifyOtp}`;
  const {mobile, otp} = data;
  const body = {
    mobile: mobile,
    otp: otp,
  };
  const result = await makePostRequest<CEPhoneOtpVerifyResponse>(url, body);
  return result.data;
}

export const epicVerifyCEPhoneOtp = (action$: Observable<CEPhoneOtpActions>) =>
  action$.pipe(
    filter(verifyCeOtp.match),
    debounceTime(250),
    map(x => x.payload),
    mergeMap(data => {
      return from(_verifyCEPhoneOtp(data)).pipe(
        mergeMap((res: CEPhoneOtpVerifyResponse) => {
          if (res?.statusCode === 200) {
            return of(
              verifiedCeOtp(res),
              setCELeadDataId(res?.data?.leadData?.id),
              setCECompletedSteps(res?.data?.leadData?.completed_steps),
              setCECibilScore(res?.data?.leadData?.cibil_score),
              setCECibilScore(res?.data?.leadData?.cibil_score),
              setCEMobileNo(res?.data?.leadData?.mobile_no),
              setCEEmail(res?.data?.leadData?.email),
            );
          }
          return of(errorVerifyingCeOtp(res));
        }),
        takeUntil(action$.pipe(filter(verifyCeOtp.match))),
        catchError((error: CEPhoneOtpVerifyResponse) => {
          return of(errorVerifyingCeOtp(error));
        }),
      );
    }),
  );

async function _resendCEOtp(
  mobile: CEPhoneResendOtpRequest,
): Promise<CEOtpResponse> {
  const url = `${Configs.checkEligibility.mobile.resendOtp}`;
  const body = {
    mobile: mobile,
  };
  const result = await makePostRequest<CEOtpResponse>(url, body);
  return result.data;
}

export const epicResendCEOtp = (action$: Observable<CEPhoneOtpActions>) =>
  action$.pipe(
    filter(resendCeOtp.match),
    debounceTime(250),
    map(x => x.payload),
    mergeMap(mobile => {
      return from(_resendCEOtp(mobile)).pipe(
        mergeMap((res: CEOtpResponse) => {
          if (res?.statusCode === 200) {
            return of(resendCeOtpSuccess(res));
          }
          return of(errorResendingCeOtp(res));
        }),
        takeUntil(action$.pipe(filter(resendCeOtp.match))),
        catchError((error: CEOtpResponse) => {
          return of(errorResendingCeOtp(error));
        }),
      );
    }),
  );
