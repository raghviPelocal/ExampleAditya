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
import {PreSanctionLetterResponse} from '../Constants/constants';
import {
  PreSanctionLetterActions,
  errorFetchingPreSanctionLetter,
  fetchPreSanctionLetter,
  fetchedPreSanctionLetter,
} from './slicePreSanctionLetter';

async function _fetchPreSanctionLetter(
  leadId: number,
): Promise<PreSanctionLetterResponse> {
  const url = `${Configs.checkEligibility.preSanctionLetter.getPreSanctionLetter}/${leadId}`;
  const result = await makeGetRequest<PreSanctionLetterResponse>(url);
  return result.data;
}

export const epicFetchPreSanctionLetter = (
  action$: Observable<PreSanctionLetterActions>,
) =>
  action$.pipe(
    filter(fetchPreSanctionLetter.match),
    debounceTime(250),
    map(x => x.payload),
    mergeMap(data => {
      return from(_fetchPreSanctionLetter(data)).pipe(
        mergeMap((res: PreSanctionLetterResponse) => {
          if (res?.statusCode === 200) {
            return of(fetchedPreSanctionLetter(res));
          }
          return of(errorFetchingPreSanctionLetter(res));
        }),
        takeUntil(action$.pipe(filter(fetchPreSanctionLetter.match))),
        catchError((error: PreSanctionLetterResponse) => {
          return of(errorFetchingPreSanctionLetter(error));
        }),
      );
    }),
  );
