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

import axios from 'axios'; // You can use your axios instance if you have interceptors!
import {
  MobileVerificationActions,
  fetchMobileOtp,
  fetchedMobileOtp,
  errorFetchingMobileOtp,
} from './sliceMobileVerification';
import { makePostRequest } from '@services/network/interceptor';
import { MobileVerificationResponse, SendOtpRequest } from '../Constants/constants';

// Async function to call your API
async function _sendMobileOtp(data: SendOtpRequest): Promise<MobileVerificationResponse> {
    const url = 'https://finversedev.adityabirlacapital.com/api/v1/partner-ship/mobile/send-otp';
    const result = await makePostRequest<MobileVerificationResponse>(url, data);
    return result.data;
  }

export const epicFetchMobileOtp = (action$: Observable<MobileVerificationActions>) =>
  action$.pipe(
    filter(fetchMobileOtp.match),
    debounceTime(250),
    map(x => x.payload),
    mergeMap(data =>
      from(_sendMobileOtp(data)).pipe(
        mergeMap((res: MobileVerificationResponse) => {
          if (res?.statusCode === 200 && res.data?.status) {
            return of(fetchedMobileOtp(res));
          }
          return of(errorFetchingMobileOtp(res.message || 'Failed to send OTP'));
        }),
        takeUntil(action$.pipe(filter(fetchMobileOtp.match))),
        catchError((error: any) => {
          return of(errorFetchingMobileOtp(error?.message || 'API Error'));
        }),
      )
    )
  );
