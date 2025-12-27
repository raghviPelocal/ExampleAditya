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
import {RpEmailRequest, RpEmailResponse} from '../Constants/constants';

import {Configs} from '@services/network/Config';
import {
  RpEmailVerificationActions,
  errorFetchingRpEmailOtp,
  fetchRpEmailOtp,
  fetchedRpEmailOtp,
} from './sliceRpEmailVerification';
import {AxiosError} from 'axios';

async function _fetchRpEmailOtp(
  data: RpEmailRequest,
): Promise<RpEmailResponse> {
  const url = `${Configs.rpOnboarding.email.sendOtp}`;
  const result = await makePostRequest<RpEmailResponse>(url, data);
  return result.data;
}

export const epicFetchRpEmailOtp = (
  action$: Observable<RpEmailVerificationActions>,
) =>
  action$.pipe(
    filter(fetchRpEmailOtp.match),
    debounceTime(250),
    map(x => x.payload),
    mergeMap(data => {
      return from(_fetchRpEmailOtp(data)).pipe(
        mergeMap((res: RpEmailResponse) => {
          if (res?.statusCode === 200) {
            return of(fetchedRpEmailOtp(res));
          }
          return of(errorFetchingRpEmailOtp(res.message));
        }),
        takeUntil(action$.pipe(filter(fetchRpEmailOtp.match))),
        catchError((error: AxiosError<RpEmailResponse>) => {
          return of(errorFetchingRpEmailOtp(error));
        }),
      );
    }),
  );
