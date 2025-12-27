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
import { makePostRequest } from '@services/network/interceptor';
import {
  fetchCaInitiateOffer,
  fetchedCaInitiateOffer,
  errorFetchingCaInitiateOffer,
  InitiateOfferActions,
  InitiateOfferRequest,
  InitiateOfferResponse,
} from './sliceCaInitiateOffer';

const URL = 'https://finversedev.adityabirlacapital.com//api/v1/partner-ship/wrapper/initiate-for-get-offer';

async function _sendInitiateOffer(data: InitiateOfferRequest): Promise<InitiateOfferResponse> {
  const result = await makePostRequest<InitiateOfferResponse>(URL, data);
  return result.data;
}

export const epicCaInitiateOffer = (action$: Observable<InitiateOfferActions>) =>
  action$.pipe(
    filter(fetchCaInitiateOffer.match),
    debounceTime(200),
    map(a => a.payload),
    mergeMap((payload) =>
      from(_sendInitiateOffer(payload)).pipe(
        mergeMap((res: InitiateOfferResponse) => {
          if (res?.statusCode === 200) {
            return of(fetchedCaInitiateOffer(res));
          }
          return of(
            errorFetchingCaInitiateOffer(res?.message || 'Failed to initiate offer')
          );
        }),
        takeUntil(action$.pipe(filter(fetchCaInitiateOffer.match))),
        catchError((err: any) =>
          of(errorFetchingCaInitiateOffer(err?.message || 'API Error'))
        )
      )
    )
  );
