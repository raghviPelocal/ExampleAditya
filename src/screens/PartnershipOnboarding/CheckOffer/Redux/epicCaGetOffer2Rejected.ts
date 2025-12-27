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
  fetchCaGetOffer2Rejected,
  fetchedCaGetOffer2Rejected,
  errorFetchingCaGetOffer2Rejected,
  Offer2Actions,
  Offer2RejectedReq,
  Offer2RejectedRes,
} from './sliceCaGetOffer2Rejected';

const URL = 'https://finversedev.adityabirlacapital.com//api/v1/partner-ship/wrapper/get-offer2-rejected';

async function _post(req: Offer2RejectedReq): Promise<Offer2RejectedRes> {
  const res = await makePostRequest<Offer2RejectedRes>(URL, req);
  return res.data;
}

export const epicCaGetOffer2Rejected = (action$: Observable<Offer2Actions>) =>
  action$.pipe(
    filter(fetchCaGetOffer2Rejected.match),
    debounceTime(200),
    map(a => a.payload),
    mergeMap((payload) =>
      from(_post(payload)).pipe(
        mergeMap((res) => {
          if (res?.statusCode === 200) return of(fetchedCaGetOffer2Rejected(res));
          return of(errorFetchingCaGetOffer2Rejected(res?.message || 'Failed'));
        }),
        takeUntil(action$.pipe(filter(fetchCaGetOffer2Rejected.match))),
        catchError((err) => of(errorFetchingCaGetOffer2Rejected(err?.message || 'API Error')))
      )
    )
  );
