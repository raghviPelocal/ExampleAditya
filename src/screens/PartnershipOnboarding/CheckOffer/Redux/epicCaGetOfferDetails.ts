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
  fetchCaGetOfferDetails,
  fetchedCaGetOfferDetails,
  errorFetchingCaGetOfferDetails,
  GetOfferDetailsActions,
  GetOfferDetailsRequest,
  GetOfferDetailsResponse,
} from './sliceCaGetOfferDetails';

const URL = 'https://finversedev.adityabirlacapital.com//api/v1/partner-ship/wrapper/get-offer-details';

async function _sendGetOfferDetails(data: GetOfferDetailsRequest): Promise<GetOfferDetailsResponse> {
  const result = await makePostRequest<GetOfferDetailsResponse>(URL, data);
  return result.data;
}

export const epicCaGetOfferDetails = (action$: Observable<GetOfferDetailsActions>) =>
  action$.pipe(
    filter(fetchCaGetOfferDetails.match),
    debounceTime(200),
    map(a => a.payload),
    mergeMap((payload) =>
      from(_sendGetOfferDetails(payload)).pipe(
        mergeMap((res: GetOfferDetailsResponse) => {
          if (res?.statusCode === 200) {
            return of(fetchedCaGetOfferDetails(res));
          }
          return of(
            errorFetchingCaGetOfferDetails(res?.message || 'Failed to fetch offer details')
          );
        }),
        takeUntil(action$.pipe(filter(fetchCaGetOfferDetails.match))),
        catchError((err: any) =>
          of(errorFetchingCaGetOfferDetails(err?.message || 'API Error'))
        )
      )
    )
  );
