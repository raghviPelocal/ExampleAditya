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

import { makeGetRequest, makePostRequest } from '@services/network/interceptor';
import { Configs } from '@services/network/Config';
import {
  LeadUpdateSyncActions,
  errorFetchLosSync,
  errorSyncLeadStatus,
  errorUpdateLeadStatus,
  fetchLosSync,
  fetchedLosSync,
  syncLeadStatus,
  syncedLeadStatus,
  updateLeadStatus,
  updatedLeadStatus,
} from './sliceLeadUpdateSync';
import {
  LeadStatusSyncRequest,
  LeadStatusSyncResponse,
  LeadStatusUpdateRequest,
  LeadStatusUpdateResponse,
  LosSyncRequest,
  LosSyncResponse,
} from '../Constants/constants';
import { fetchLeadListing } from './sliceLeadListing';

async function _leadStatusUpdate(
  data: LeadStatusUpdateRequest,
): Promise<LeadStatusUpdateResponse> {
  const url = `${Configs.newLead.updateleadstatus}/${data.leadId}`;
  const result = await makeGetRequest<LeadStatusUpdateResponse>(url);
  return result.data;
}

export const epicLeadStatusUpdate = (
  action$: Observable<LeadUpdateSyncActions>,
) =>
  action$.pipe(
    filter(updateLeadStatus.match),
    debounceTime(250),
    map(x => x.payload),
    mergeMap(data => {
      return from(_leadStatusUpdate(data)).pipe(
        mergeMap((res: LeadStatusUpdateResponse) => {
          if (res?.statusCode === 200) {
            return of(updatedLeadStatus(res));
          }
          return of(errorUpdateLeadStatus(res));
        }),
        takeUntil(action$.pipe(filter(updateLeadStatus.match))),
        catchError((error: LeadStatusUpdateResponse) => {
          return of(errorUpdateLeadStatus(error));
        }),
      );
    }),
  );

async function _leadStatusSync(
  data: LeadStatusSyncRequest,
): Promise<LeadStatusSyncResponse> {
  const url = `${Configs.newLead.leadpush}/${data.leadId}`;
  const result = await makeGetRequest<LeadStatusSyncResponse>(url);
  return result.data;
}

export const epicLeadStatusSync = (
  action$: Observable<LeadUpdateSyncActions>,
) =>
  action$.pipe(
    filter(syncLeadStatus.match),
    debounceTime(250),
    map(x => x.payload),
    mergeMap(data => {
      return from(_leadStatusSync(data)).pipe(
        mergeMap((res: LeadStatusSyncResponse) => {
          if (res?.statusCode === 200) {
            return of(syncedLeadStatus(res?.data));
          }
          return of(errorSyncLeadStatus(res));
        }),
        takeUntil(action$.pipe(filter(syncLeadStatus.match))),
        catchError((error: LeadStatusSyncResponse) => {
          return of(errorSyncLeadStatus(error));
        }),
      );
    }),
  );

//LOS Sync
async function _leadStatusLosSync(
  data: LosSyncRequest,
): Promise<LeadStatusSyncResponse> {
  const url = `${Configs.newLead.losSync}/${data.leadId}`;
  const result = await makePostRequest<LosSyncResponse>(url);
  return result.data;
}

export const epicLeadStatusLosSync = (
  action$: Observable<LeadUpdateSyncActions>,
) =>
  action$.pipe(
    filter(fetchLosSync.match),
    debounceTime(250),
    map(x => x.payload),
    mergeMap(data => {
      return from(_leadStatusLosSync(data)).pipe(
        mergeMap((res: LosSyncResponse) => {
          if (res?.statusCode === 200) {
            return of(fetchedLosSync(res), fetchLeadListing());
          }
          return of(errorFetchLosSync(res));
        }),
        takeUntil(action$.pipe(filter(fetchLosSync.match))),
        catchError((error: LosSyncResponse) => {
          return of(errorFetchLosSync(error));
        }),
      );
    }),
  );
