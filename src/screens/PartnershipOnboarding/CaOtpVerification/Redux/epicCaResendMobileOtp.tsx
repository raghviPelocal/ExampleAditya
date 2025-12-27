import { Observable, from, of } from 'rxjs';
import { filter, debounceTime, mergeMap, catchError, takeUntil } from 'rxjs/operators';
import { makePostRequest } from '@services/network/interceptor';
import { Configs } from '@services/network/Config';

import {
  fetchCaResendMobileOtp,
  fetchedCaResendMobileOtp,
  errorResendCaMobileOtp,
  ResendMobileOtpActions,
} from './sliceCaResendMobileOtp';
import { ResendMobileOtpRequest, ResendMobileOtpResponse } from '../Constants/constants';

async function _resendMobileOtp(
  data: ResendMobileOtpRequest,
): Promise<ResendMobileOtpResponse> {
  const url = 'https://finversedev.adityabirlacapital.com/api/v1/partner-ship/ca/mobile/resend-otp';
  const result = await makePostRequest<ResendMobileOtpResponse>(url, data);
  return result.data;
}

export const epicCaResendMobileOtp = (action$: Observable<ResendMobileOtpActions>) =>
  action$.pipe(
    filter(fetchCaResendMobileOtp.match),
    debounceTime(250),
    mergeMap(action => {
      return from(_resendMobileOtp(action.payload)).pipe(
        mergeMap((res: ResendMobileOtpResponse) => {
          if (res?.statusCode === 200) {
            return of(fetchedCaResendMobileOtp(res));
          }
          return of(errorResendCaMobileOtp(res.message || 'Error resending OTP'));
        }),
        takeUntil(action$.pipe(filter(fetchCaResendMobileOtp.match))),
        catchError((error: any) => {
          return of(errorResendCaMobileOtp(error?.message || 'Error resending OTP'));
        }),
      );
    }),
  );
