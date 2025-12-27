// Redux/epicEmailVerification.ts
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
  
  import { makePostRequest } from '@services/network/interceptor';
  import { SendEmailOtpRequest, EmailVerificationResponse } from '../Constants/constants';
  import {
    EmailVerificationActions,
    fetchEmailOtp,
    fetchedEmailOtp,
    errorFetchingEmailOtp,
  } from './sliceEmailVerification';
  
  async function _sendEmailOtp(data: SendEmailOtpRequest): Promise<EmailVerificationResponse> {
    const url = 'https://finversedev.adityabirlacapital.com/api/v1/partner-ship/send-email-otp';
    const result = await makePostRequest<EmailVerificationResponse>(url, data);
    return result.data;
  }
  
  export const epicFetchEmailOtp = (action$: Observable<EmailVerificationActions>) =>
    action$.pipe(
      filter(fetchEmailOtp.match),
      debounceTime(250),
      map(x => x.payload),
      mergeMap(data =>
        from(_sendEmailOtp(data)).pipe(
          mergeMap((res: EmailVerificationResponse) => {
            if (res?.statusCode === 200 && res.data?.status) {
              return of(fetchedEmailOtp(res));
            }
            return of(errorFetchingEmailOtp(res.message || 'Failed to send Email OTP'));
          }),
          takeUntil(action$.pipe(filter(fetchEmailOtp.match))),
          catchError((error: any) => {
            return of(errorFetchingEmailOtp(error?.message || 'API Error'));
          }),
        )
      )
    );
  