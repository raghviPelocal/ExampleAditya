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
import {VariantResponse} from '../Constants/constants';
import {
  LeadVariantActions,
  errorFetchVariant,
  fetchVariant,
  fetchedVariant,
} from './sliceLeadVariantList';

async function _leadVariantList(
  productId: number | undefined,
): Promise<VariantResponse> {
  const url = `${Configs.newLead.variantList}/${productId}`;
  const result = await makeGetRequest<VariantResponse>(url);

  return result.data;
}

export const epicVariantList = (action$: Observable<LeadVariantActions>) =>
  action$.pipe(
    filter(fetchVariant.match),
    debounceTime(250),
    map(x => x.payload),
    mergeMap(productId => {
      return from(_leadVariantList(productId)).pipe(
        mergeMap((res: VariantResponse) => {
          if (res?.statusCode === 200) {
            return of(fetchedVariant(res));
          }
          return of(errorFetchVariant(res));
        }),
        takeUntil(action$.pipe(filter(fetchVariant.match))),
        catchError((error: VariantResponse) => {
          return of(errorFetchVariant(error));
        }),
      );
    }),
  );
