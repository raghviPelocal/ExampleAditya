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
  DistributionTypeRequest,
  PostDistributionTypeResponse,
} from '../Constants/constants';
import {
  RpDistributionTypeActions,
  postDistributionType,
  postDistributionTypeError,
  postDistributionTypeSuccess,
} from './sliceRpDistributionType';

async function _postDistributionType(
  data: DistributionTypeRequest,
): Promise<PostDistributionTypeResponse> {
  const url = `${Configs.rpOnboarding.distributionType.postDistributionType}`;
  const result = await makePostRequest<PostDistributionTypeResponse>(url, data);
  return result.data;
}

export const epicPostDistributionType = (
  action$: Observable<RpDistributionTypeActions>,
) =>
  action$.pipe(
    filter(postDistributionType.match),
    debounceTime(250),
    map(x => x.payload),
    mergeMap(data => {
      return from(_postDistributionType(data)).pipe(
        mergeMap((res: PostDistributionTypeResponse) => {
          if (res?.statusCode === 200) {
            return of(postDistributionTypeSuccess(res));
          }
          return of(postDistributionTypeError(res));
        }),
        takeUntil(action$.pipe(filter(postDistributionType.match))),
        catchError((error: PostDistributionTypeResponse) => {
          return of(postDistributionTypeError(error));
        }),
      );
    }),
  );
