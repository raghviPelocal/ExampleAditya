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
  BankVerificationRequest,
  PostBankVerificationResponse,
} from '../Constants/constants';
import {
  RpBankVerificationActions,
  postBankVerification,
  postBankVerificationError,
  postBankVerificationSuccess,
} from './sliceBankVerification';

async function _postBankVerification(
  data: BankVerificationRequest,
): Promise<PostBankVerificationResponse> {
  const url = `${Configs.rpOnboarding.BankVerification.verifyBank}`;
  const result = await makePostRequest<PostBankVerificationResponse>(url, data);
  return result.data;
}

export const epicPostBankVerification = (
  action$: Observable<RpBankVerificationActions>,
) =>
  action$.pipe(
    filter(postBankVerification.match),
    debounceTime(250),
    map(x => x.payload),
    mergeMap(data => {
      return from(_postBankVerification(data)).pipe(
        mergeMap((res: PostBankVerificationResponse) => {
          if (res?.statusCode === 200) {
            return of(postBankVerificationSuccess(res));
          }
          return of(postBankVerificationError(res));
        }),
        takeUntil(action$.pipe(filter(postBankVerification.match))),
        catchError((error: PostBankVerificationResponse) => {
          return of(postBankVerificationError(error));
        }),
      );
    }),
  );
