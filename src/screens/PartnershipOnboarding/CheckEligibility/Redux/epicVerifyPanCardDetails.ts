// Redux/epicVerifyPanCardDetails.ts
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
    fetchVerifyPanCardDetails,
    fetchedVerifyPanCardDetails,
    errorFetchingVerifyPanCardDetails,
    VerifyPanCardDetailsActions,
  } from './sliceVerifyPanCardDetails';
  import { VerifyPanCardDetailsRequest, VerifyPanCardDetailsResponse } from '../Constants/constants';
  
  // Inline async function here:
  async function _sendVerifyPanCardDetails(data: VerifyPanCardDetailsRequest): Promise<VerifyPanCardDetailsResponse> {
    const url = 'https://finversedev.adityabirlacapital.com/api/v1/partner-ship/verify-pan-card-details';
    const result = await makePostRequest<VerifyPanCardDetailsResponse>(url, data);
    return result.data;
  }
  
  export const epicVerifyPanCardDetails = (action$: Observable<VerifyPanCardDetailsActions>) =>
    action$.pipe(
      filter(fetchVerifyPanCardDetails.match),
      debounceTime(250),
      map(x => x.payload),
      mergeMap(data =>
        from(_sendVerifyPanCardDetails(data)).pipe(
          mergeMap((res: VerifyPanCardDetailsResponse) => {
            if (res?.statusCode === 200) {
              return of(fetchedVerifyPanCardDetails(res));
            }
            return of(errorFetchingVerifyPanCardDetails(res.message || 'Failed to verify PAN'));
          }),
          takeUntil(action$.pipe(filter(fetchVerifyPanCardDetails.match))),
          catchError((error: any) => {
            return of(errorFetchingVerifyPanCardDetails(error?.message || 'API Error'));
          }),
        )
      )
    );
  