import { Observable, from, of } from 'rxjs';
import { catchError, debounceTime, filter, map, mergeMap, takeUntil } from 'rxjs/operators';
import { makePostRequest } from '@services/network/interceptor';

import {
  fetchFinboxInitiateBank,
  fetchedFinboxInitiateBank,
  errorFetchingFinboxInitiateBank,
  FinboxInitiateBankActions,
  FinboxInitiateBankRequest,
  FinboxInitiateBankResponse,
} from './sliceFinboxInitiateBank';

const URL =
  'https://finversedev.adityabirlacapital.com/api/v1/partner-ship/finbox/initiate-for-get-doc-upload-url-and-add-update-bank-details';

async function _sendFinboxInitiateBank(
  data: FinboxInitiateBankRequest
): Promise<FinboxInitiateBankResponse> {
  const res = await makePostRequest<FinboxInitiateBankResponse>(URL, data);
  return res.data;
}

export const epicFinboxInitiateBank = (actions$: Observable<FinboxInitiateBankActions>) =>
  actions$.pipe(
    filter(fetchFinboxInitiateBank.match),
    debounceTime(250),
    map(a => a.payload),
    mergeMap((payload: FinboxInitiateBankRequest) =>
      from(_sendFinboxInitiateBank(payload)).pipe(
        mergeMap((res: FinboxInitiateBankResponse) => {
          if (res?.statusCode === 200) {
            return of(fetchedFinboxInitiateBank(res));
          }
          return of(
            errorFetchingFinboxInitiateBank(res?.message || 'Failed to initiate Finbox banking request')
          );
        }),
        takeUntil(actions$.pipe(filter(fetchFinboxInitiateBank.match))),
        catchError((err: any) =>
          of(errorFetchingFinboxInitiateBank(err?.message || 'API Error'))
        )
      )
    )
  );
