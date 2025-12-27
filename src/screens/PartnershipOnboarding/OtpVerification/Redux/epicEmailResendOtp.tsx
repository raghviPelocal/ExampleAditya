import { Observable, from, of } from 'rxjs';
import { filter, debounceTime, mergeMap, catchError, takeUntil } from 'rxjs/operators';
import { makePostRequest } from '@services/network/interceptor';
import { Configs } from '@services/network/Config';
import {
  fetchResendEmailOtp,
  fetchedResendEmailOtp,
  errorResendEmailOtp,
  ResendEmailOtpActions,
} from './sliceResendEmailOtp';
import { ResendEmailOtpRequest, ResendEmailOtpResponse } from '../Constants/constants';

async function _resendEmailOtp(
  data: ResendEmailOtpRequest
): Promise<ResendEmailOtpResponse> {
  const url = 'https://finversedev.adityabirlacapital.com/api/v1/partner-ship/resend-email-otp';
  const result = await makePostRequest<ResendEmailOtpResponse>(url, data);
  return result.data;
}

export const epicEmailResendOtp = (action$: Observable<ResendEmailOtpActions>) =>
  action$.pipe(
    filter(fetchResendEmailOtp.match),
    debounceTime(200),
    mergeMap(action => {
      return from(_resendEmailOtp(action.payload)).pipe(
        mergeMap((res: ResendEmailOtpResponse) => {
          if (res?.statusCode === 200) {
            return of(fetchedResendEmailOtp(res));
          }
          return of(errorResendEmailOtp(res.message || 'Failed to resend email OTP'));
        }),
        takeUntil(action$.pipe(filter(fetchResendEmailOtp.match))),
        catchError((error: any) => {
          return of(errorResendEmailOtp(error?.message || 'Failed to resend email OTP'));
        }),
      );
    }),
  );
