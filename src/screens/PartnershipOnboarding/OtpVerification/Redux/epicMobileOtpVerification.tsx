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
  import {
    fetchMobileOtpVerification,
    fetchedMobileOtpVerification,
    errorFetchingMobileOtpVerification,
    MobileOtpVerificationActions,
  } from './sliceMobileOtpVerification';
  import { OtpVerificationRequest, OtpVerificationResponse } from '../Constants/constants';
  
  // Async function to call your API
  async function _verifyMobileOtp(data: OtpVerificationRequest): Promise<OtpVerificationResponse> {
    const url = 'https://finversedev.adityabirlacapital.com/api/v1/partner-ship/mobile/verify-otp';
    const result = await makePostRequest<OtpVerificationResponse>(url, data);
    return result.data;
  }
  
  export const epicMobileOtpVerification = (action$: Observable<MobileOtpVerificationActions>) =>
    action$.pipe(
      filter(fetchMobileOtpVerification.match),
      debounceTime(250),
      map(x => x.payload),
      mergeMap(data =>
        from(_verifyMobileOtp(data)).pipe(
          mergeMap((res: OtpVerificationResponse) => {
            if (res?.statusCode === 200 && res?.data?.status) {
              return of(fetchedMobileOtpVerification(res));
            }
            return of(errorFetchingMobileOtpVerification(res.message || 'Failed to verify Mobile OTP'));
          }),
          takeUntil(action$.pipe(filter(fetchMobileOtpVerification.match))),
          catchError((error: any) => {
            return of(errorFetchingMobileOtpVerification(error?.message || 'API Error'));
          }),
        )
      )
    );
  