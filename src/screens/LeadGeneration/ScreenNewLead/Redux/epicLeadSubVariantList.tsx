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
import {SubVariantRequest, SubVariantResponse} from '../Constants/constants';
import {
  SubVariantActions,
  errorFetchSubVariant,
  fetchSubVariant,
  fetchedSubVariant,
} from './sliceLeadSubVariantList';

async function _subVariantList(
  data: SubVariantRequest,
): Promise<SubVariantResponse> {
  const url = `${Configs.newLead.subVariantList}?product_id=${data.productId}&varient_id=${data.variantId}`;
  const result = await makeGetRequest<SubVariantResponse>(url);

  return result.data;
}

export const epicSubVariantList = (action$: Observable<SubVariantActions>) =>
  action$.pipe(
    filter(fetchSubVariant.match),
    debounceTime(250),
    map(x => x.payload),
    mergeMap(data => {
      return from(_subVariantList(data)).pipe(
        mergeMap((res: SubVariantResponse) => {
          if (res?.statusCode === 200) {
            return of(fetchedSubVariant(res));
          }
          return of(errorFetchSubVariant(res));
        }),
        takeUntil(action$.pipe(filter(fetchSubVariant.match))),
        catchError((error: SubVariantResponse) => {
          return of(errorFetchSubVariant(error));
        }),
      );
    }),
  );
