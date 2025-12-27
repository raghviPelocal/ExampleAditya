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
import {
  LeadDetailsActions,
  errorFetchLeadDetails,
  fetchLeadDetails,
  fetchedLeadDetails,
} from './sliceLeadDetails';
import {LeadDetailsRequest, LeadDetailsResponse} from '../Constants/constants';

async function _leadDetails(
  _data: LeadDetailsRequest,
): Promise<LeadDetailsResponse> {
  const url = `${Configs.newLead.leadDetails}/${_data?.leadId}`;
  const result = await makeGetRequest<LeadDetailsResponse>(url);

  return result.data;
}

export const epicLeadDetails = (action$: Observable<LeadDetailsActions>) =>
  action$.pipe(
    filter(fetchLeadDetails.match),
    debounceTime(250),
    map(x => x.payload),
    mergeMap(data => {
      return from(_leadDetails(data)).pipe(
        mergeMap((res: LeadDetailsResponse) => {
          if (res?.statusCode === 200) {
            return of(fetchedLeadDetails(res));
          }
          return of(errorFetchLeadDetails(res));
        }),
        takeUntil(action$.pipe(filter(fetchLeadDetails.match))),
        catchError((error: LeadDetailsResponse) => {
          return of(errorFetchLeadDetails(error));
        }),
      );
    }),
  );
