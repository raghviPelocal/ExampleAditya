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
  LeadListingActions,
  errorFetchLeadListing,
  fetchLeadListing,
  fetchedLeadListing,
  isNoListData,
  stopPaginationApi,
} from './sliceLeadListing';
import {LeadListingRequest, LeadListingResponse} from '../Constants/constants';
import {StateObservable} from 'redux-observable';
import {rootState} from '@services/redux/rootState';

async function _leadList(
  data: LeadListingRequest,
): Promise<LeadListingResponse> {
  const url = `${Configs.newLead.leadListing}?limit=10&page=${data.page}`;
  const result = await makeGetRequest<LeadListingResponse>(url);

  return result.data;
}

export const epicLeadList = (
  action$: Observable<LeadListingActions>,
  state$: StateObservable<rootState>,
) =>
  action$.pipe(
    filter(fetchLeadListing.match),
    debounceTime(250),
    map(x => x.payload),
    mergeMap(() => {
      const {pageNumber, leadListingData} = state$.value.reducerLeadListing;

      return from(_leadList({page: pageNumber})).pipe(
        mergeMap((res: LeadListingResponse) => {
          if (res?.statusCode === 200) {
            if (pageNumber === 1) {
              if (res.data.leads.length === 0) {
                return of(isNoListData(true), stopPaginationApi(true));
              }
              if (res.data.leads.length < 10) {
                return of(
                  fetchedLeadListing(res?.data.leads),
                  stopPaginationApi(true),
                );
              }
              return of(fetchedLeadListing(res.data.leads));
            } else {
              const newData = [...leadListingData].concat(res.data.leads);
              if (res.data.leads.length === 0) {
                return of(fetchedLeadListing(newData), stopPaginationApi(true));
              }
              return of(fetchedLeadListing(newData));
            }
          }
          return of(errorFetchLeadListing(res));
        }),
        takeUntil(action$.pipe(filter(fetchLeadListing.match))),
        catchError((error: LeadListingResponse) => {
          return of(errorFetchLeadListing(error));
        }),
      );
    }),
  );
