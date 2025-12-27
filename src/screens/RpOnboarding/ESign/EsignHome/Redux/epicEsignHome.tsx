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
  EsignHomeActions,
  errorFetchingGetSignedPdf,
  fetchGetSignedPdf,
  fetchedGetSignedPdf,
} from './sliceEsignHome';
import {ResponseGetSignedPdf} from '../Constants/constants';
import { isDisplayZoomed } from 'react-native-device-info';

async function _fetchGetSignedPdf(): Promise<ResponseGetSignedPdf> {
  const url = `${Configs.rpOnboarding.eSign.getSignedPdf}`;
  const result = await makePostRequest<ResponseGetSignedPdf>(url);
  return result.data;
}

export const epicGetSignedPdf = (action$: Observable<EsignHomeActions>) =>
  action$.pipe(
    filter(fetchGetSignedPdf.match),
    debounceTime(250),
    map(x => x.payload),
    mergeMap(() => {
      return from(_fetchGetSignedPdf()).pipe(
        mergeMap((res: ResponseGetSignedPdf) => {
          if (res?.statusCode === 200) {
            return of(fetchedGetSignedPdf(res));
          }
          return of(errorFetchingGetSignedPdf(res.message));
        }),
        takeUntil(action$.pipe(filter(fetchGetSignedPdf.match))),
        catchError((error: AxiosError<ResponseGetSignedPdf>) => {
          return of(errorFetchingGetSignedPdf(error));
        }),
      );
    }),
  );
