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
    fetchCaVerifyPanCardDetails,
    fetchedCaVerifyPanCardDetails,
    errorFetchingCaVerifyPanCardDetails,
    VerifyPanCardDetailsActions,
  } from './sliceCaVerifyPanCardDetails';
  import { VerifyPanCardDetailsRequest, VerifyPanCardDetailsResponse } from '../../ApplicantDetailsScreen/Constants/constants';
  
  // Inline async function here:
  async function _sendVerifyPanCardDetails(data: VerifyPanCardDetailsRequest): Promise<VerifyPanCardDetailsResponse> {
    const url = 'https://finversedev.adityabirlacapital.com/api/v1/partner-ship/ca/verify-pan-card-details';
    const result = await makePostRequest<VerifyPanCardDetailsResponse>(url, data);
    return result.data;
  }
  
  export const epicCaVerifyPanCardDetails = (action$: Observable<VerifyPanCardDetailsActions>) =>
    action$.pipe(
      filter(fetchCaVerifyPanCardDetails.match),
      debounceTime(250),
      map(x => x.payload),
      mergeMap(data =>
        from(_sendVerifyPanCardDetails(data)).pipe(
          mergeMap((res: VerifyPanCardDetailsResponse) => {
            if (res?.statusCode === 200) {
              return of(fetchedCaVerifyPanCardDetails(res));
            }
            return of(errorFetchingCaVerifyPanCardDetails(res.message || 'Failed to verify PAN'));
          }),
          takeUntil(action$.pipe(filter(fetchCaVerifyPanCardDetails.match))),
          catchError((error: any) => {
            return of(errorFetchingCaVerifyPanCardDetails(error?.message || 'API Error'));
          }),
        )
      )
    );
  