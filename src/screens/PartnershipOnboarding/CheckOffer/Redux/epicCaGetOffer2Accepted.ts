import {
  Observable,
  from,
  of,
  filter,
  debounceTime,
  map,
  mergeMap,
  takeUntil,
  catchError,
} from 'rxjs';
import { makePostRequest } from '@services/network/interceptor';
import {
  fetchCaGetOffer2Accepted,
  fetchedCaGetOffer2Accepted,
  errorFetchingCaGetOffer2Accepted,
  type Offer2AcceptedRequest,
  type Offer2AcceptedResponse,
  type Offer2AcceptedActions,
} from './sliceCaGetOffer2Accepted';

const URL =
  'https://finversedev.adityabirlacapital.com//api/v1/partner-ship/wrapper/get-offer2-accepted';

async function _call(body: Offer2AcceptedRequest): Promise<Offer2AcceptedResponse> {
  const res = await makePostRequest<Offer2AcceptedResponse>(URL, body);
  return res.data;
}

export const epicCaGetOffer2Accepted = (action$: Observable<Offer2AcceptedActions>) =>
  action$.pipe(
    filter(fetchCaGetOffer2Accepted.match),
    debounceTime(200),
    map(a => a.payload),
    mergeMap((payload: Offer2AcceptedRequest) =>
      from(_call(payload)).pipe(
        mergeMap((res: Offer2AcceptedResponse) =>
          res?.statusCode === 200
            ? of(fetchedCaGetOffer2Accepted(res))
            : of(errorFetchingCaGetOffer2Accepted(res?.message || 'Failed to accept bureau offer'))
        ),
        takeUntil(action$.pipe(filter(fetchCaGetOffer2Accepted.match))),
        catchError((err: any) =>
          of(errorFetchingCaGetOffer2Accepted(err?.message || 'API Error'))
        )
      )
    )
  );
