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
  EsignPDFViewer,
  errorFetchingGetSignedDocument,
  fetchGetSignedDocument,
  fetchedGetSignedDocument,
} from './slicePDFViewer';
import {
  RequestGetSignedDocument,
  ResponseGetSignedDocument,
} from '../Constants/constants';

async function _fetchGetSignedDocument(
  data: RequestGetSignedDocument,
): Promise<ResponseGetSignedDocument> {
  const url = `${Configs.rpOnboarding.eSign.getSignedDoc}`;
  const result = await makePostRequest<ResponseGetSignedDocument>(url, data);
  return result.data;
}

export const epicGetSignedDocument = (action$: Observable<EsignPDFViewer>) =>
  action$.pipe(
    filter(fetchGetSignedDocument.match),
    debounceTime(250),
    map(x => x.payload),
    mergeMap(data => {
      return from(_fetchGetSignedDocument(data)).pipe(
        mergeMap((res: ResponseGetSignedDocument) => {
          if (res?.statusCode === 200) {
            return of(fetchedGetSignedDocument(res));
          }
          return of(errorFetchingGetSignedDocument(res.message));
        }),
        takeUntil(action$.pipe(filter(fetchGetSignedDocument.match))),
        catchError((error: AxiosError<ResponseGetSignedDocument>) => {
          return of(errorFetchingGetSignedDocument(error));
        }),
      );
    }),
  );
