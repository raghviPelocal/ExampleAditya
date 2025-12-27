import {
  Observable,
  filter,
  debounceTime,
  map,
  switchMap,
  from,
  catchError,
  of,
} from 'rxjs';
import { makePostRequest } from '@services/network/interceptor';
import {
  fetchCaAddUpdateDetails,
  fetchedCaAddUpdateDetails,
  errorFetchingCaAddUpdateDetails,
  CaAddUpdateDetailsActions,
} from './sliceCaAddUpdateDetails';
import {
  CaAddUpdateDetailsRequest,
  CaAddUpdateDetailsResponse,
} from './sliceCaAddUpdateDetails';

// Single responsibility call
async function _sendAddUpdateDetails(
  data: CaAddUpdateDetailsRequest
): Promise<CaAddUpdateDetailsResponse> {
  const url =
    'https://finversedev.adityabirlacapital.com/api/v1/partner-ship/ca/add-update-details';
  const result = await makePostRequest<CaAddUpdateDetailsResponse>(url, data);
  return result.data;
}

export const epicCaAddUpdateDetails = (action$: Observable<CaAddUpdateDetailsActions>) =>
  action$.pipe(
    filter(fetchCaAddUpdateDetails.match),
    debounceTime(250),
    map(a => a.payload),
    switchMap((payload) =>
      from(_sendAddUpdateDetails(payload)).pipe(
        map((res) =>
          res?.statusCode === 200
            ? fetchedCaAddUpdateDetails(res)
            : errorFetchingCaAddUpdateDetails(res?.message || 'Failed to save details')
        ),
        catchError((err: any) =>
          of(errorFetchingCaAddUpdateDetails(err?.message || 'API Error'))
        )
      )
    )
  );
