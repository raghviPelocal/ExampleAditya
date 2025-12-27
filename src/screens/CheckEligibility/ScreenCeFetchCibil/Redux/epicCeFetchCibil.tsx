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
  CECibilScoreActions,
  errorFetchingCECibilScore,
  errorFetchingItrDetails,
  fetchCECibilScore,
  fetchItrDetails,
  fetchedCECibilScore,
  fetchedItrDetails,
} from './sliceCeFetchCibil';
import {
  CECibilRequest,
  CECibilResponse,
  ItrRequest,
  ItrResponse,
} from '../Constants/constants';

async function _fetchCECibilScore(
  data: CECibilRequest,
): Promise<CECibilResponse> {
  const url = `${Configs.checkEligibility.cibilScore.fetchCibil}/${data.leadId}`;
  const result = await makeGetRequest<CECibilResponse>(url);
  return result.data;
}

export const epicFetchCECibilScore = (
  action$: Observable<CECibilScoreActions>,
) =>
  action$.pipe(
    filter(fetchCECibilScore.match),
    debounceTime(250),
    map(x => x.payload),
    mergeMap(data => {
      return from(_fetchCECibilScore(data)).pipe(
        mergeMap((res: CECibilResponse) => {
          if (res?.statusCode === 200) {
            return of(fetchedCECibilScore(res));
          }
          return of(errorFetchingCECibilScore(res));
        }),
        takeUntil(action$.pipe(filter(fetchCECibilScore.match))),
        catchError((error: CECibilResponse) => {
          return of(errorFetchingCECibilScore(error));
        }),
      );
    }),
  );

async function _fetchItrDetails(data: ItrRequest): Promise<ItrResponse> {
  const url = `${Configs.checkEligibility.itrDetail.getItrDetails}/${data.leadId}`;
  const result = await makeGetRequest<ItrResponse>(url);

  return result.data;
}

export const epicFetchItrDetails = (action$: Observable<CECibilScoreActions>) =>
  action$.pipe(
    filter(fetchItrDetails.match),
    debounceTime(250),
    map(x => x.payload),
    mergeMap(data => {
      return from(_fetchItrDetails(data)).pipe(
        mergeMap((res: ItrResponse) => {
          if (res?.statusCode === 200) {
            return of(fetchedItrDetails(res));
          }
          return of(errorFetchingItrDetails(res));
        }),
        takeUntil(action$.pipe(filter(fetchItrDetails.match))),
        catchError((error: ItrResponse) => {
          return of(errorFetchingItrDetails(error));
        }),
      );
    }),
  );
