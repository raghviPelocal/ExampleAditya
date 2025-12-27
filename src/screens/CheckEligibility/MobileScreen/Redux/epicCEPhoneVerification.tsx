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

import {makePostRequest} from '@services/network/interceptor';
import {Configs} from '@services/network/Config';
import {CEOtpResponse, CEPhoneVerifyRequest} from '../Constants/constants';
import {
  CEPhoneVerificationActions,
  errorFetchingCEOtp,
  fetchCEOtp,
  fetchedCEOtp,
} from './sliceCEPhoneVerification';

async function _fetchCEOtp(data: CEPhoneVerifyRequest): Promise<CEOtpResponse> {
  const url = `${Configs.checkEligibility.mobile.sendOtp}`;
  const result = await makePostRequest<CEOtpResponse>(url, data);
  return result.data;
}

export const epicFetchCEOtp = (
  action$: Observable<CEPhoneVerificationActions>,
) =>
  action$.pipe(
    filter(fetchCEOtp.match),
    debounceTime(250),
    map(x => x.payload),
    mergeMap(data => {
      return from(_fetchCEOtp(data)).pipe(
        mergeMap((res: CEOtpResponse) => {
          if (res?.statusCode === 200) {
            return of(fetchedCEOtp(res));
          }
          return of(errorFetchingCEOtp(res));
        }),
        takeUntil(action$.pipe(filter(fetchCEOtp.match))),
        catchError((error: CEOtpResponse) => {
          return of(errorFetchingCEOtp(error));
        }),
      );
    }),
  );
