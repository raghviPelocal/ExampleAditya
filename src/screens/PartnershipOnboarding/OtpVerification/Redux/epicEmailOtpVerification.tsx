import { Observable, from, of } from 'rxjs';
import { catchError, debounceTime, filter, map, mergeMap, takeUntil } from 'rxjs/operators';
import { makePostRequest } from '@services/network/interceptor'; // Adjust import as per your project structure
import {
  fetchEmailOtpVerification,
  fetchedEmailOtpVerification,
  errorFetchingEmailOtpVerification,
  EmailOtpVerificationActions
} from './sliceEmailOtpVerification';
import { EmailOtpVerificationRequest, EmailOtpVerificationResponse } from '../Constants/constants';

async function _verifyEmailOtp(data: EmailOtpVerificationRequest): Promise<EmailOtpVerificationResponse> {
  const url = 'https://finversedev.adityabirlacapital.com/api/v1/partner-ship/verify-email-otp';
  const result = await makePostRequest<EmailOtpVerificationResponse>(url, data);
  return result.data;
}

export const epicEmailOtpVerification = (action$: Observable<EmailOtpVerificationActions>) =>
  action$.pipe(
    filter(fetchEmailOtpVerification.match),
    debounceTime(250),
    map(x => x.payload),
    mergeMap(data =>
      from(_verifyEmailOtp(data)).pipe(
        mergeMap((res: EmailOtpVerificationResponse) => {
          if (res?.statusCode === 200 && res?.data?.status) {
            return of(fetchedEmailOtpVerification(res));
          }
          return of(errorFetchingEmailOtpVerification(res.message || 'Failed to verify email OTP'));
        }),
        takeUntil(action$.pipe(filter(fetchEmailOtpVerification.match))),
        catchError((error: any) => of(errorFetchingEmailOtpVerification(error?.message || 'API Error')))
      )
    )
  );
