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
  CEMonthlyObligationRequest,
  CEMonthlyObligationResponse,
} from '../Constants/constants';
import {
  CEMonthlyObligationActions,
  postMonthlyObligation,
  postMonthlyObligationError,
  postMonthlyObligationSuccess,
} from './sliceCEMonthlyObligation';

async function _postCEMonthlyObligation(
  data: CEMonthlyObligationRequest,
): Promise<CEMonthlyObligationResponse> {
  const url = `${Configs.checkEligibility.slider.monthlyObligation}`;
  const result = await makePostRequest<CEMonthlyObligationResponse>(url, data);
  return result.data;
}

export const epicPostCEMonthlyObligation = (
  action$: Observable<CEMonthlyObligationActions>,
) =>
  action$.pipe(
    filter(postMonthlyObligation.match),
    debounceTime(250),
    map(x => x.payload),
    mergeMap(data => {
      return from(_postCEMonthlyObligation(data)).pipe(
        mergeMap((res: CEMonthlyObligationResponse) => {
          if (res?.statusCode === 200) {
            return of(postMonthlyObligationSuccess(res));
          }
          return of(postMonthlyObligationError(res));
        }),
        takeUntil(action$.pipe(filter(postMonthlyObligation.match))),
        catchError((error: CEMonthlyObligationResponse) => {
          return of(postMonthlyObligationError(error));
        }),
      );
    }),
  );
