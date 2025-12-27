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

import {makeGetRequest} from '@services/network/interceptor';
import {Configs} from '@services/network/Config';
import {LeadStatusResponse} from '../Constants/constants';
import {
  StatusActions,
  errorFetchStatus,
  fetchStatus,
  fetchedStatus,
} from './sliceLeadStatus';

async function _leadStatus(): Promise<LeadStatusResponse> {
  const url = `${Configs.newLead.leadStatus}`;
  const result = await makeGetRequest<LeadStatusResponse>(url);

  return result.data;
}

export const epicLeadStatus = (action$: Observable<StatusActions>) =>
  action$.pipe(
    filter(fetchStatus.match),
    debounceTime(250),
    map(x => x.payload),
    mergeMap(() => {
      return from(_leadStatus()).pipe(
        mergeMap((res: LeadStatusResponse) => {
          if (res?.statusCode === 200) {
            return of(fetchedStatus(res?.data));
          }
          return of(errorFetchStatus(res));
        }),
        takeUntil(action$.pipe(filter(fetchStatus.match))),
        catchError((error: LeadStatusResponse) => {
          return of(errorFetchStatus(error));
        }),
      );
    }),
  );
