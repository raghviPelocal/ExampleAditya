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

import {makeGetRequest} from '@services/network/interceptor';
import {Configs} from '@services/network/Config';
import {
  LeadProductActions,
  errorFetchProduct,
  fetchProduct,
  fetchedProduct,
} from './sliceLeadProductList';
import {LeadProductResponse} from '../Constants/constants';

async function _leadProductList(): Promise<LeadProductResponse> {
  const url = `${Configs.newLead.productList}`;
  const result = await makeGetRequest<LeadProductResponse>(url);

  return result.data;
}

export const epicLeadProductList = (action$: Observable<LeadProductActions>) =>
  action$.pipe(
    filter(fetchProduct.match),
    debounceTime(250),
    map(x => x.payload),
    mergeMap(() => {
      return from(_leadProductList()).pipe(
        mergeMap((res: LeadProductResponse) => {
          if (res?.statusCode === 200) {
            return of(fetchedProduct(res));
          }
          return of(errorFetchProduct(res));
        }),
        takeUntil(action$.pipe(filter(fetchProduct.match))),
        catchError((error: LeadProductResponse) => {
          return of(errorFetchProduct(error));
        }),
      );
    }),
  );
