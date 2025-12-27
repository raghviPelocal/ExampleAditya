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
import {LeadFilterRequest, LeadListingResponse} from '../Constants/constants';
import {
  LeadFilterDataActions,
  errorFetchLeadFilterData,
  fetchLeadFilterData,
  fetchedLeadFilterData,
  isFilterPaginationEnd,
  isNoFilterData,
} from './sliceLeadFilter';
import {StateObservable} from 'redux-observable';
import {rootState} from '@services/redux/rootState';

async function _leadFilterList(
  page: number,
  _data: LeadFilterRequest | undefined,
): Promise<LeadListingResponse> {
  const url = `${Configs.newLead.leadListing}?limit=10&page=${page}${
    _data?.searchStr ? `&search_str=${_data?.searchStr}` : ''
  }${_data?.date ? `&created_date=${_data?.date}` : ''}${
    _data?.status ? `&status=${_data?.status}` : ''
  }`;

  // let formattedUrl = url.replace(/\s+/g, '');
  const result = await makeGetRequest<LeadListingResponse>(url);

  return result.data;
}

export const epicLeadFilter = (
  action$: Observable<LeadFilterDataActions>,
  state$: StateObservable<rootState>,
) =>
  action$.pipe(
    filter(fetchLeadFilterData.match),
    debounceTime(250),
    map(x => x.payload),
    mergeMap(_data => {
      const {pageNumber, leadFilterData} = state$.value.reducerLeadFilterData;
      return from(_leadFilterList(pageNumber, _data)).pipe(
        mergeMap((res: LeadListingResponse) => {
          if (res?.statusCode === 200) {
            if (pageNumber === 1) {
              if (res.data.leads.length === 0) {
                return of(isNoFilterData(true), isFilterPaginationEnd(true));
              }
              if (res.data.leads.length < 10) {
                return of(
                  fetchedLeadFilterData(res?.data.leads),
                  isFilterPaginationEnd(true),
                );
              }
              return of(fetchedLeadFilterData(res?.data.leads));
            } else {
              const newData = [...leadFilterData].concat(res.data.leads);
              if (res.data.leads.length === 0) {
                return of(
                  fetchedLeadFilterData(newData),
                  isFilterPaginationEnd(true),
                );
              }
              return of(fetchedLeadFilterData(newData));
            }
          }
          return of(errorFetchLeadFilterData(res));
        }),
        takeUntil(action$.pipe(filter(fetchLeadFilterData.match))),
        catchError((error: LeadListingResponse) => {
          return of(errorFetchLeadFilterData(error));
        }),
      );
    }),
  );
