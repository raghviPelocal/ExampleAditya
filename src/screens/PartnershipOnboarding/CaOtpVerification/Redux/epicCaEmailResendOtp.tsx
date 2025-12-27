import { Observable, from, of } from 'rxjs';
import { filter, debounceTime, mergeMap, catchError, takeUntil } from 'rxjs/operators';
import { makePostRequest } from '@services/network/interceptor';
import { Configs } from '@services/network/Config';
import {
  fetchCaResendEmailOtp,
  fetchedCaResendEmailOtp,
  errorResendCaEmailOtp,
  ResendEmailOtpActions,
} from './sliceCaResendEmailOtp';
import { ResendEmailOtpRequest, ResendEmailOtpResponse } from '../Constants/constants';

async function _resendEmailOtp(
  data: ResendEmailOtpRequest
): Promise<ResendEmailOtpResponse> {
  const url = 'https://finversedev.adityabirlacapital.com/api/v1/partner-ship/ca/resend-email-otp';
  const result = await makePostRequest<ResendEmailOtpResponse>(url, data);
  return result.data;
}

export const epicCaEmailResendOtp = (action$: Observable<ResendEmailOtpActions>) =>
  action$.pipe(
    filter(fetchCaResendEmailOtp.match),
    debounceTime(200),
    mergeMap(action => {
      return from(_resendEmailOtp(action.payload)).pipe(
        mergeMap((res: ResendEmailOtpResponse) => {
          if (res?.statusCode === 200) {
            return of(fetchedCaResendEmailOtp(res));
          }
          return of(errorResendCaEmailOtp(res.message || 'Failed to resend email OTP'));
        }),
        takeUntil(action$.pipe(filter(fetchCaResendEmailOtp.match))),
        catchError((error: any) => {
          return of(errorResendCaEmailOtp(error?.message || 'Failed to resend email OTP'));
        }),
      );
    }),
  );
