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
  fetchCaGetOffer1Rejected,
  fetchedCaGetOffer1Rejected,
  errorFetchingCaGetOffer1Rejected,
  BureauRejectActions,
  BureauRejectRequest,
  BureauRejectResponse,
} from './sliceCaGetOffer1Rejected';

const URL =
  'https://finversedev.adityabirlacapital.com//api/v1/partner-ship/wrapper/get-offer1-rejected';

async function _sendRejected(data: BureauRejectRequest): Promise<BureauRejectResponse> {
  const res = await makePostRequest<BureauRejectResponse>(URL, data);
  return res.data;
}

export const epicCaGetOffer1Rejected = (action$: Observable<BureauRejectActions>) =>
  action$.pipe(
    filter(fetchCaGetOffer1Rejected.match),
    debounceTime(200),
    map(a => a.payload),
    mergeMap((payload) =>
      from(_sendRejected(payload)).pipe(
        mergeMap((res: BureauRejectResponse) => {
          if (res?.statusCode === 200) {
            return of(fetchedCaGetOffer1Rejected(res));
          }
          return of(
            errorFetchingCaGetOffer1Rejected(res?.message || 'Failed to initiate bureau offer')
          );
        }),
        takeUntil(action$.pipe(filter(fetchCaGetOffer1Rejected.match))),
        catchError((err: any) =>
          of(errorFetchingCaGetOffer1Rejected(err?.message || 'API Error'))
        )
      )
    )
  );
