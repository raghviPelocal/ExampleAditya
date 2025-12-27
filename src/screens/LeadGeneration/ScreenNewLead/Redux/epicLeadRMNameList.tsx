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
import {
  LeadRMNameActions,
  errorFetchRMName,
  fetchRMName,
  fetchedRMName,
} from './sliceLeadRMNameList';
import {LeadRMNameResponse, PayloadRmName} from '../Constants/constants';

async function _leadRMNameList(
  _data: PayloadRmName,
): Promise<LeadRMNameResponse> {
  const url = `${Configs.newLead.fetchSM}`;
  const result = await makePostRequest<LeadRMNameResponse>(url, _data);

  return result.data;
}

export const epicLeadRMNameList = (action$: Observable<LeadRMNameActions>) =>
  action$.pipe(
    filter(fetchRMName.match),
    debounceTime(250),
    map(x => x.payload),
    mergeMap(data => {
      return from(_leadRMNameList(data)).pipe(
        mergeMap((res: LeadRMNameResponse) => {
          if (res?.statusCode === 200) {
            return of(fetchedRMName(res));
          }
          return of(errorFetchRMName(res));
        }),
        takeUntil(action$.pipe(filter(fetchRMName.match))),
        catchError((error: LeadRMNameResponse) => {
          return of(errorFetchRMName(error));
        }),
      );
    }),
  );
