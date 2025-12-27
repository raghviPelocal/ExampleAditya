// ./Redux/epicCaGetOffer1Accepted.ts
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
  fetchCaGetOffer1Accepted,
  fetchedCaGetOffer1Accepted,
  errorFetchingCaGetOffer1Accepted,
  Offer1AcceptedActions,
  Offer1AcceptedRequest,
  Offer1AcceptedResponse,
} from './sliceCaGetOffer1Accepted';

const URL =
  'https://finversedev.adityabirlacapital.com//api/v1/partner-ship/wrapper/get-offer1-accepted';

async function _postAccept(data: Offer1AcceptedRequest): Promise<Offer1AcceptedResponse> {
  const result = await makePostRequest<Offer1AcceptedResponse>(URL, data);
  return result.data;
}

export const epicCaGetOffer1Accepted = (action$: Observable<Offer1AcceptedActions>) =>
  action$.pipe(
    filter(fetchCaGetOffer1Accepted.match),
    debounceTime(200),
    map(a => a.payload),
    mergeMap((payload) =>
      from(_postAccept(payload)).pipe(
        mergeMap((res: Offer1AcceptedResponse) => {
          if (res?.statusCode === 200) {
            return of(fetchedCaGetOffer1Accepted(res));
          }
          return of(
            errorFetchingCaGetOffer1Accepted(res?.message || 'Failed to accept offer')
          );
        }),
        takeUntil(action$.pipe(filter(fetchCaGetOffer1Accepted.match))),
        catchError((err: any) =>
          of(errorFetchingCaGetOffer1Accepted(err?.message || 'API Error'))
        )
      )
    )
  );
