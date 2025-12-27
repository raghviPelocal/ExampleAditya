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
    fetchCaMobileOtpVerification,
    fetchedCaMobileOtpVerification,
    errorFetchingCaMobileOtpVerification,
    MobileOtpVerificationActions,
  } from './sliceCaMobileOtpVerification';
  import { OtpVerificationRequest, OtpVerificationResponse } from '../Constants/constants';
  
  // Async function to call your API
  async function _verifyMobileOtp(data: OtpVerificationRequest): Promise<OtpVerificationResponse> {
    const url = 'https://finversedev.adityabirlacapital.com/api/v1/partner-ship/ca/mobile/verify-otp';
    const result = await makePostRequest<OtpVerificationResponse>(url, data);
    return result.data;
  }
  
  export const epicCaMobileOtpVerification = (action$: Observable<MobileOtpVerificationActions>) =>
    action$.pipe(
      filter(fetchCaMobileOtpVerification.match),
      debounceTime(250),
      map(x => x.payload),
      mergeMap(data =>
        from(_verifyMobileOtp(data)).pipe(
          mergeMap((res: OtpVerificationResponse) => {
            if (res?.statusCode === 200 && res?.data?.status) {
              return of(fetchedCaMobileOtpVerification(res));
            }
            return of(errorFetchingCaMobileOtpVerification(res.message || 'Failed to verify Mobile OTP'));
          }),
          takeUntil(action$.pipe(filter(fetchCaMobileOtpVerification.match))),
          catchError((error: any) => {
            return of(errorFetchingCaMobileOtpVerification(error?.message || 'API Error'));
          }),
        )
      )
    );
  