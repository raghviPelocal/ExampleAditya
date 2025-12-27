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
  fetchCaApplicantsInfo,
  fetchedCaApplicantsInfo,
  errorFetchingCaApplicantsInfo,
  ApplicantsInfoActions,
} from './sliceCaApplicantsInfo';

import { ApplicantsInfoRequest, ApplicantsInfoResponse } from './sliceCaApplicantsInfo';

async function _sendApplicantsInfo(data: ApplicantsInfoRequest): Promise<ApplicantsInfoResponse> {
  const url = 'https://finversedev.adityabirlacapital.com/api/v1/partner-ship/info';
  const result = await makePostRequest<ApplicantsInfoResponse>(url, data);
  return result.data;
}

export const epicCaApplicantsInfo = (action$: Observable<ApplicantsInfoActions>) =>
  action$.pipe(
    filter(fetchCaApplicantsInfo.match),
    debounceTime(200),
    map(a => a.payload),
    mergeMap((payload) =>
      from(_sendApplicantsInfo(payload)).pipe(
        mergeMap((res: ApplicantsInfoResponse) => {
          if (res?.statusCode === 200) {
            return of(fetchedCaApplicantsInfo(res));
          }
          return of(errorFetchingCaApplicantsInfo(res?.message || 'Failed to fetch applicants info'));
        }),
        takeUntil(action$.pipe(filter(fetchCaApplicantsInfo.match))),
        catchError((err: any) => of(errorFetchingCaApplicantsInfo(err?.message || 'API Error')))
      )
    )
  );
