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

import {AxiosError} from 'axios';
import {
  EsignSignedDocScreen,
  errorFetchingGetDocketInfo,
  fetchGetDocketInfo,
  fetchedGetDocketInfo,
} from './sliceDocketInfo';
import {
  RequestGetDocketInfo,
  ResponseGetDocketInfo,
} from '../Constants/constants';

async function _fetchGetDocketInfo(
  data: RequestGetDocketInfo,
): Promise<ResponseGetDocketInfo> {
  const url = `${Configs.rpOnboarding.eSign.getDocketInfo}`;
  const result = await makePostRequest<ResponseGetDocketInfo>(url, data);
  return result.data;
}

export const epicGetDocketInfo = (action$: Observable<EsignSignedDocScreen>) =>
  action$.pipe(
    filter(fetchGetDocketInfo.match),
    debounceTime(250),
    map(x => x.payload),
    mergeMap(data => {
      return from(_fetchGetDocketInfo(data)).pipe(
        mergeMap((res: ResponseGetDocketInfo) => {
          if (res?.statusCode === 200) {
            return of(fetchedGetDocketInfo(res));
          }
          return of(errorFetchingGetDocketInfo(res.message));
        }),
        takeUntil(action$.pipe(filter(fetchGetDocketInfo.match))),
        catchError((error: AxiosError<ResponseGetDocketInfo>) => {
          return of(errorFetchingGetDocketInfo(error));
        }),
      );
    }),
  );
