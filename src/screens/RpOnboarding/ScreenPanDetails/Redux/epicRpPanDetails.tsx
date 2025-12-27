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

import {makeGetRequest, makePostRequest} from '@services/network/interceptor';
import {
  PanDeDupeApiResponse,
  PanDeDupeRequest,
  PanDetailsRequest,
  PanDetailsResponse,
} from '../Constants/constants';

import {Configs} from '@services/network/Config';
import {
  RpPanDetailsActions,
  errorFetchingPanDuplication,
  errorFetchingRpPanDetails,
  fetchPanDuplication,
  fetchRpPanDetails,
  fetchedPanDuplication,
  fetchedRpPanDetails,
} from './sliceRpPanDetails';

async function _fetchRpPanDetails(
  data: PanDetailsRequest,
): Promise<PanDetailsResponse> {
  const url = `${Configs.rpOnboarding.pan.getPanDetails}`;
  const result = await makePostRequest<PanDetailsResponse>(url, data);
  return result.data;
}

export const epicFetchRpPanDetails = (
  action$: Observable<RpPanDetailsActions>,
) =>
  action$.pipe(
    filter(fetchRpPanDetails.match),
    debounceTime(250),
    map(x => x.payload),
    mergeMap(data => {
      return from(_fetchRpPanDetails(data)).pipe(
        mergeMap((res: PanDetailsResponse) => {
          if (res?.statusCode === 200) {
            return of(fetchedRpPanDetails(res));
          }
          return of(errorFetchingRpPanDetails(res));
        }),
        takeUntil(action$.pipe(filter(fetchRpPanDetails.match))),
        catchError((error: PanDetailsResponse) => {
          return of(errorFetchingRpPanDetails(error));
        }),
      );
    }),
  );

async function _fetchPanDuplication(
  data: PanDeDupeRequest,
): Promise<PanDeDupeApiResponse> {
  const url = `${Configs.rpOnboarding.pan.getPanDuplication}/${data?.pan_number}`;
  const result = await makeGetRequest<PanDeDupeApiResponse>(url);
  return result.data;
}

export const epicFetchPanDuplication = (
  action$: Observable<RpPanDetailsActions>,
) =>
  action$.pipe(
    filter(fetchPanDuplication.match),
    debounceTime(250),
    map(x => x.payload),
    mergeMap(data => {
      return from(_fetchPanDuplication(data)).pipe(
        mergeMap((res: PanDeDupeApiResponse) => {
          if (res?.statusCode === 200) {
            return of(fetchedPanDuplication(res));
          }
          return of(errorFetchingPanDuplication(res));
        }),
        takeUntil(action$.pipe(filter(fetchPanDuplication.match))),
        catchError((error: PanDeDupeApiResponse) => {
          return of(errorFetchingPanDuplication(error));
        }),
      );
    }),
  );
