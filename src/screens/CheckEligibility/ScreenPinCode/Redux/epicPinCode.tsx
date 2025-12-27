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

import {makePostRequest} from '@services/network/interceptor';
import {Configs} from '@services/network/Config';
import {
  FetchAddressRequest,
  FetchAddressResponse,
  PostAddressRequest,
  PostAddressResponse,
} from '../Constants/constants';
import {
  CEPinCodeActions,
  errorFetchingAddress,
  fetchAddress,
  fetchedAddress,
  postAddress,
  postAddressError,
  postAddressSuccess,
} from './slicePinCode';

async function _fetchAddress(
  data: FetchAddressRequest,
): Promise<FetchAddressResponse> {
  const url = `${Configs.checkEligibility.address.fetchAddress}`;
  const result = await makePostRequest<FetchAddressResponse>(url, data);
  return result.data;
}

export const epicFetchAddress = (action$: Observable<CEPinCodeActions>) =>
  action$.pipe(
    filter(fetchAddress.match),
    debounceTime(250),
    map(x => x.payload),
    mergeMap(data => {
      return from(_fetchAddress(data)).pipe(
        mergeMap((res: FetchAddressResponse) => {
          if (res?.statusCode === 200) {
            return of(fetchedAddress(res));
          }
          return of(errorFetchingAddress(res));
        }),
        takeUntil(action$.pipe(filter(fetchAddress.match))),
        catchError((error: FetchAddressResponse) => {
          return of(errorFetchingAddress(error));
        }),
      );
    }),
  );

async function _postAddress(
  data: PostAddressRequest,
): Promise<PostAddressResponse> {
  const url = `${Configs.checkEligibility.address.saveAddress}`;
  const result = await makePostRequest<PostAddressResponse>(url, data);
  return result.data;
}

export const epicPostAddress = (action$: Observable<CEPinCodeActions>) =>
  action$.pipe(
    filter(postAddress.match),
    debounceTime(250),
    map(x => x.payload),
    mergeMap(data => {
      return from(_postAddress(data)).pipe(
        mergeMap((res: PostAddressResponse) => {
          if (res?.statusCode === 200) {
            return of(postAddressSuccess(res));
          }
          return of(postAddressError(res));
        }),
        takeUntil(action$.pipe(filter(postAddress.match))),
        catchError((error: PostAddressResponse) => {
          return of(postAddressError(error));
        }),
      );
    }),
  );
