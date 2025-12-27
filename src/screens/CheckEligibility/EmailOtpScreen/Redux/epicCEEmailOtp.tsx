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
  CEEmailOtpRequest,
  CEEmailOtpVerifyResponse,
  CEEmailResendOtpRequest,
} from '../Constants/constants';
import {
  CEEmailOtpActions,
  errorResendingCEEmailOtp,
  errorVerifyingCEEmailOtp,
  resendCEEmailOtp,
  resendCEEmailOtpSuccess,
  verifiedCEEmailOtp,
  verifyCEEmailOtp,
} from './sliceCEEmailOtp';
import {CEEmailResponse} from '@screens/CheckEligibility/CheckEligibilityEmailVerification/Constants/constants';

async function _verifyCEEmailOtp(
  data: CEEmailOtpRequest,
): Promise<CEEmailOtpVerifyResponse> {
  const url = `${Configs.checkEligibility.email.verifyOtp}`;
  const result = await makePostRequest<CEEmailOtpVerifyResponse>(url, data);
  return result.data;
}

export const epicVerifyCEEmailOtp = (action$: Observable<CEEmailOtpActions>) =>
  action$.pipe(
    filter(verifyCEEmailOtp.match),
    debounceTime(250),
    map(x => x.payload),
    mergeMap(data => {
      return from(_verifyCEEmailOtp(data)).pipe(
        mergeMap((res: CEEmailOtpVerifyResponse) => {
          if (res?.statusCode === 200) {
            return of(verifiedCEEmailOtp(res));
          }
          return of(errorVerifyingCEEmailOtp(res));
        }),
        takeUntil(action$.pipe(filter(verifyCEEmailOtp.match))),
        catchError((error: CEEmailOtpVerifyResponse) => {
          return of(errorVerifyingCEEmailOtp(error));
        }),
      );
    }),
  );

async function _resendCEEmailOtp(
  data: CEEmailResendOtpRequest,
): Promise<CEEmailResponse> {
  const url = `${Configs.checkEligibility.email.resendOtp}`;
  const result = await makePostRequest<CEEmailResponse>(url, data);
  return result.data;
}

export const epicResendCEEmailOtp = (action$: Observable<CEEmailOtpActions>) =>
  action$.pipe(
    filter(resendCEEmailOtp.match),
    debounceTime(250),
    map(x => x.payload),
    mergeMap(data => {
      return from(_resendCEEmailOtp(data)).pipe(
        mergeMap((res: CEEmailResponse) => {
          if (res?.statusCode === 200) {
            return of(resendCEEmailOtpSuccess(res));
          }
          return of(errorResendingCEEmailOtp(res));
        }),
        takeUntil(action$.pipe(filter(resendCEEmailOtp.match))),
        catchError((error: CEEmailResponse) => {
          return of(errorResendingCEEmailOtp(error));
        }),
      );
    }),
  );
