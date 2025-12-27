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
import {PanDetailsRequest, PanDetailsResponse} from '../Constants/constants';

import {Configs} from '@services/network/Config';
import {
  CePanDetailsActions,
  errorFetchingCePanDetails,
  fetchCePanDetails,
  fetchedCePanDetails,
} from './sliceCePanDetails';

async function _fetchCePanDetails(
  data: PanDetailsRequest,
): Promise<PanDetailsResponse> {
  const url = `${Configs.checkEligibility.pan.panDetails}`;
  const result = await makePostRequest<PanDetailsResponse>(url, data);
  return result.data;
}

export const epicFetchCePanDetails = (
  action$: Observable<CePanDetailsActions>,
) =>
  action$.pipe(
    filter(fetchCePanDetails.match),
    debounceTime(250),
    map(x => x.payload),
    mergeMap(data => {
      return from(_fetchCePanDetails(data)).pipe(
        mergeMap((res: PanDetailsResponse) => {
          if (res?.statusCode === 200) {
            return of(fetchedCePanDetails(res));
          }
          return of(errorFetchingCePanDetails(res));
        }),
        takeUntil(action$.pipe(filter(fetchCePanDetails.match))),
        catchError((error: PanDetailsResponse) => {
          return of(errorFetchingCePanDetails(error));
        }),
      );
    }),
  );
