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
  RpEmailOtpRequest,
  RpEmailOtpVerifyResponse,
  RpEmailResendOtpRequest,
} from '../Constants/constants';
import {
  RpEmailOtpActions,
  errorResendingRpEmailOtp,
  errorVerifyingRpEmailOtp,
  resendRpEmailOtp,
  resendRpEmailOtpSuccess,
  verifiedRpEmailOtp,
  verifyRpEmailOtp,
} from './sliceRpEmailOtp';
import {RpEmailResponse} from '@screens/RpOnboarding/ScreenRpEmailVerification/Constants/constants';

async function _verifyRpEmailOtp(
  data: RpEmailOtpRequest,
): Promise<RpEmailOtpVerifyResponse> {
  const url = `${Configs.rpOnboarding.email.verifyOtp}`;
  const {email, otp} = data;
  const body = {
    email: email,
    otp: otp,
  };
  const result = await makePostRequest<RpEmailOtpVerifyResponse>(url, body);
  return result.data;
}

export const epicVerifyRpEmailOtp = (action$: Observable<RpEmailOtpActions>) =>
  action$.pipe(
    filter(verifyRpEmailOtp.match),
    debounceTime(250),
    map(x => x.payload),
    mergeMap(data => {
      return from(_verifyRpEmailOtp(data)).pipe(
        mergeMap((res: RpEmailOtpVerifyResponse) => {
          if (res?.statusCode === 200) {
            return of(verifiedRpEmailOtp(res));
          }
          return of(errorVerifyingRpEmailOtp(res));
        }),
        takeUntil(action$.pipe(filter(verifyRpEmailOtp.match))),
        catchError((error: RpEmailOtpVerifyResponse) => {
          return of(errorVerifyingRpEmailOtp(error));
        }),
      );
    }),
  );

async function _resendEmailOtp(
  email: RpEmailResendOtpRequest,
): Promise<RpEmailResponse> {
  const url = `${Configs.rpOnboarding.email.resendOtp}`;
  const body = {
    email: email,
  };
  const result = await makePostRequest<RpEmailResponse>(url, body);
  return result.data;
}

export const epicResendEmailOtp = (action$: Observable<RpEmailOtpActions>) =>
  action$.pipe(
    filter(resendRpEmailOtp.match),
    debounceTime(250),
    map(x => x.payload),
    mergeMap(email => {
      return from(_resendEmailOtp(email)).pipe(
        mergeMap((res: RpEmailResponse) => {
          if (res?.statusCode === 200) {
            return of(resendRpEmailOtpSuccess(res));
          }
          return of(errorResendingRpEmailOtp(res));
        }),
        takeUntil(action$.pipe(filter(resendRpEmailOtp.match))),
        catchError((error: RpEmailResponse) => {
          return of(errorResendingRpEmailOtp(error));
        }),
      );
    }),
  );
