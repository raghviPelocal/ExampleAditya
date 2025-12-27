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
    fetchCaEmailOtp,
    fetchedCaEmailOtp,
    errorFetchingCaEmailOtp,
  } from './sliceCaEmailVerification';
  
  async function _sendEmailOtp(data: SendEmailOtpRequest): Promise<EmailVerificationResponse> {
    const url = 'https://finversedev.adityabirlacapital.com/api/v1/partner-ship/ca/send-email-otp';
    const result = await makePostRequest<EmailVerificationResponse>(url, data);
    return result.data;
  }
  
  export const epicCaFetchEmailOtp = (action$: Observable<EmailVerificationActions>) =>
    action$.pipe(
      filter(fetchCaEmailOtp.match),
      debounceTime(250),
      map(x => x.payload),
      mergeMap(data =>
        from(_sendEmailOtp(data)).pipe(
          mergeMap((res: EmailVerificationResponse) => {
            if (res?.statusCode === 200 && res.data?.status) {
              return of(fetchedCaEmailOtp(res));
            }
            return of(errorFetchingCaEmailOtp(res.message || 'Failed to send Email OTP'));
          }),
          takeUntil(action$.pipe(filter(fetchCaEmailOtp.match))),
          catchError((error: any) => {
            return of(errorFetchingCaEmailOtp(error?.message || 'API Error'));
          }),
        )
      )
    );
  