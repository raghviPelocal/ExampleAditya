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
import {AxiosError} from 'axios';
import {CEEmailRequest, CEEmailResponse} from '../Constants/constants';
import {
  CEEmailVerificationActions,
  errorFetchingCEEmailOtp,
  fetchCEEmailOtp,
  fetchedCEEmailOtp,
} from './sliceCEEmailVerification';

async function _fetchCEEmailOtp(
  data: CEEmailRequest,
): Promise<CEEmailResponse> {
  const url = `${Configs.checkEligibility.email.sendOtp}`;
  const result = await makePostRequest<CEEmailResponse>(url, data);
  return result.data;
}

export const epicFetchCEEmailOtp = (
  action$: Observable<CEEmailVerificationActions>,
) =>
  action$.pipe(
    filter(fetchCEEmailOtp.match),
    debounceTime(250),
    map(x => x.payload),
    mergeMap(data => {
      return from(_fetchCEEmailOtp(data)).pipe(
        mergeMap((res: CEEmailResponse) => {
          if (res?.statusCode === 200) {
            return of(fetchedCEEmailOtp(res));
          }
          return of(errorFetchingCEEmailOtp(res.message));
        }),
        takeUntil(action$.pipe(filter(fetchCEEmailOtp.match))),
        catchError((error: AxiosError<CEEmailResponse>) => {
          return of(errorFetchingCEEmailOtp(error));
        }),
      );
    }),
  );
