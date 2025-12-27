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
  import { makePostRequest } from '@services/network/interceptor'; // Your axios instance
  import {
    fetchVerifyPincodeDetails,
    fetchedVerifyPincodeDetails,
    errorFetchingVerifyPincodeDetails,
    VerifyPincodeDetailsActions,
  } from './sliceVerifyPincodeDetails';
  import { VerifyPincodeDetailsRequest, VerifyPincodeDetailsResponse } from '../Constants/constants';
  
  // Async function for the POST request
  async function _sendVerifyPincodeDetails(data: VerifyPincodeDetailsRequest): Promise<VerifyPincodeDetailsResponse> {
    const url = 'https://finversedev.adityabirlacapital.com/api/v1/partner-ship/verify-pincode-details';
    const result = await makePostRequest<VerifyPincodeDetailsResponse>(url, data);
    return result.data;
  }
  
  export const epicVerifyPincodeDetails = (action$: Observable<VerifyPincodeDetailsActions>) =>
    action$.pipe(
      filter(fetchVerifyPincodeDetails.match),
      debounceTime(200),
      map(x => x.payload),
      mergeMap(data =>
        from(_sendVerifyPincodeDetails(data)).pipe(
          mergeMap((res: VerifyPincodeDetailsResponse) => {
            if (res?.statusCode === 200) {
              return of(fetchedVerifyPincodeDetails(res));
            }
            return of(errorFetchingVerifyPincodeDetails(res.message || 'Failed to verify pincode'));
          }),
          takeUntil(action$.pipe(filter(fetchVerifyPincodeDetails.match))),
          catchError((error: any) => {
            return of(errorFetchingVerifyPincodeDetails(error?.message || 'API Error'));
          }),
        )
      )
    );
  