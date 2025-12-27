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
  EmploymentTypeResponse,
  EmploymentTypeVerifyRequest,
} from '../Constants/constants';
import {
  EmploymentTypeActions,
  postEmploymentType,
  postEmploymentTypeError,
  postEmploymentTypeSuccess,
} from './sliceEmploymentType';

async function _postEmploymentType(
  data: EmploymentTypeVerifyRequest,
): Promise<EmploymentTypeResponse> {
  const url = `${Configs.checkEligibility.employmentType.postEmploymentType}`;
  const result = await makePostRequest<EmploymentTypeResponse>(url, data);
  return result.data;
}

export const epicPostEmploymentType = (
  action$: Observable<EmploymentTypeActions>,
) =>
  action$.pipe(
    filter(postEmploymentType.match),
    debounceTime(250),
    map(x => x.payload),
    mergeMap(data => {
      return from(_postEmploymentType(data)).pipe(
        mergeMap((res: EmploymentTypeResponse) => {
          if (res?.statusCode === 200) {
            return of(postEmploymentTypeSuccess(res));
          }
          return of(postEmploymentTypeError(res));
        }),
        takeUntil(action$.pipe(filter(postEmploymentType.match))),
        catchError((error: EmploymentTypeResponse) => {
          return of(postEmploymentTypeError(error));
        }),
      );
    }),
  );
