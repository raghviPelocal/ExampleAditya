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
import {CreateLeadRequest, CreateLeadResponse} from '../Constants/constants';
import {
  CreateLeadActions,
  createLead,
  createdLead,
  errorCreateLead,
} from './sliceCreateLead';

async function _createLead(
  data: CreateLeadRequest,
): Promise<CreateLeadResponse> {
  const url = `${Configs.newLead.createLead}`;
  const result = await makePostRequest<CreateLeadResponse>(url, data);

  return result.data;
}

export const epicCreateLead = (action$: Observable<CreateLeadActions>) =>
  action$.pipe(
    filter(createLead.match),
    debounceTime(250),
    map(x => x.payload),
    mergeMap(data => {
      return from(_createLead(data)).pipe(
        mergeMap((res: CreateLeadResponse) => {
          if (res?.statusCode === 200) {
            return of(createdLead(res));
          }
          return of(errorCreateLead(res));
        }),
        takeUntil(action$.pipe(filter(createLead.match))),
        catchError((error: CreateLeadResponse) => {
          return of(errorCreateLead(error));
        }),
      );
    }),
  );
