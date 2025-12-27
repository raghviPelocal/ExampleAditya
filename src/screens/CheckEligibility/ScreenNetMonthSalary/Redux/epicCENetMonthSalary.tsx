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
  CENetMonthSalaryRequest,
  CENetMonthSalaryResponse,
} from '../Constants/constants';
import {
  CENetMonthSalaryActions,
  postNetMonthSalary,
  postNetMonthSalaryError,
  postNetMonthSalarySuccess,
} from './sliceCENetMonthSalary';

async function _postCENetMonthSalary(
  data: CENetMonthSalaryRequest,
): Promise<CENetMonthSalaryResponse> {
  const url = `${Configs.checkEligibility.slider.monthlySalary}`;
  const result = await makePostRequest<CENetMonthSalaryResponse>(url, data);
  return result.data;
}

export const epicPostCENetMonthSalary = (
  action$: Observable<CENetMonthSalaryActions>,
) =>
  action$.pipe(
    filter(postNetMonthSalary.match),
    debounceTime(250),
    map(x => x.payload),
    mergeMap(data => {
      return from(_postCENetMonthSalary(data)).pipe(
        mergeMap((res: CENetMonthSalaryResponse) => {
          if (res?.statusCode === 200) {
            return of(postNetMonthSalarySuccess(res));
          }
          return of(postNetMonthSalaryError(res));
        }),
        takeUntil(action$.pipe(filter(postNetMonthSalary.match))),
        catchError((error: CENetMonthSalaryResponse) => {
          return of(postNetMonthSalaryError(error));
        }),
      );
    }),
  );
