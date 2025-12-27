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
import {
  MobileVerificationActions,
  fetchCaMobileOtp,
  fetchedCaMobileOtp,
  errorFetchingCaMobileOtp,
} from './sliceCaMobileVerification';
import { makePostRequest } from '@services/network/interceptor';
import { MobileVerificationResponse, SendOtpRequest } from '../Constants/constants';

// Async API
async function _sendMobileOtp(data: SendOtpRequest): Promise<MobileVerificationResponse> {
  const url = 'https://finversedev.adityabirlacapital.com/api/v1/partner-ship/ca/mobile/send-otp';
  const result = await makePostRequest<MobileVerificationResponse>(url, data);
  return result.data;
}

export const epicCaFetchMobileOtp = (action$: Observable<MobileVerificationActions>) =>
  action$.pipe(
    filter(fetchCaMobileOtp.match),
    debounceTime(250),
    map(a => a.payload),
    mergeMap((data) =>
      from(_sendMobileOtp(data)).pipe(
        mergeMap((res: MobileVerificationResponse) => {
          if (res?.statusCode === 200 && res.data?.status) {
            return of(fetchedCaMobileOtp(res));
          }
          return of(errorFetchingCaMobileOtp(res.message || 'Failed to send OTP'));
        }),
        takeUntil(action$.pipe(filter(fetchCaMobileOtp.match))),
        catchError((error: any) => of(errorFetchingCaMobileOtp(error?.message || 'API Error'))),
      )
    )
  );
