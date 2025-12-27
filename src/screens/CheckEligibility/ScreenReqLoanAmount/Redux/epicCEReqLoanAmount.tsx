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
  CEReqLoanAmountRequest,
  CEReqLoanAmountResponse,
} from '../Constants/constants';
import {
  CEReqLoanAmountActions,
  postReqLoanAmount,
  postReqLoanAmountError,
  postReqLoanAmountSuccess,
} from './sliceCEReqLoanAmount';

async function _postCEReqLoanAmount(
  data: CEReqLoanAmountRequest,
): Promise<CEReqLoanAmountResponse> {
  const url = `${Configs.checkEligibility.slider.reqLoanAmount}`;
  const result = await makePostRequest<CEReqLoanAmountResponse>(url, data);
  return result.data;
}

export const epicPostCEReqLoanAmount = (
  action$: Observable<CEReqLoanAmountActions>,
) =>
  action$.pipe(
    filter(postReqLoanAmount.match),
    debounceTime(250),
    map(x => x.payload),
    mergeMap(data => {
      return from(_postCEReqLoanAmount(data)).pipe(
        mergeMap((res: CEReqLoanAmountResponse) => {
          if (res?.statusCode === 200) {
            return of(postReqLoanAmountSuccess(res));
          }
          return of(postReqLoanAmountError(res));
        }),
        takeUntil(action$.pipe(filter(postReqLoanAmount.match))),
        catchError((error: CEReqLoanAmountResponse) => {
          return of(postReqLoanAmountError(error));
        }),
      );
    }),
  );
