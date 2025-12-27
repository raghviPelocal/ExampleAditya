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
  AccountVerificationRequest,
  AccountVerificationRequestFinal,
  AccountVerificationResponse,
  AccountVerificationResponseFinal,
} from '../Constants/constant';
import {
  RpAccountVerificationActions,
  postAccountVerification,
  postAccountVerificationError,
  postAccountVerificationFinal,
  postAccountVerificationFinalError,
  postAccountVerificationFinalSuccess,
  postAccountVerificationSuccess,
} from './sliceRpAccountVerification';

async function _postAccountVerification(
  data: AccountVerificationRequest,
): Promise<AccountVerificationResponse> {
  const url = `${Configs.rpOnboarding.accountVerification.postAccountVerification}`;
  const result = await makePostRequest<AccountVerificationResponse>(url, data);
  return result.data;
}

export const epicPostAccountVerification = (
  action$: Observable<RpAccountVerificationActions>,
) =>
  action$.pipe(
    filter(postAccountVerification.match),
    debounceTime(250),
    map(x => x.payload),
    mergeMap(data => {
      return from(_postAccountVerification(data)).pipe(
        mergeMap((res: AccountVerificationResponse) => {
          if (res?.statusCode === 200) {
            return of(postAccountVerificationSuccess(res));
          }
          return of(postAccountVerificationError(res));
        }),
        takeUntil(action$.pipe(filter(postAccountVerification.match))),
        catchError((error: AccountVerificationResponse) => {
          return of(postAccountVerificationError(error));
        }),
      );
    }),
  );

async function _postAccountVerificationFinal(
  data: AccountVerificationRequestFinal,
): Promise<AccountVerificationResponseFinal> {
  const url = `${Configs.rpOnboarding.accountVerification.postAccountVerificationFinal}`;
  const result = await makePostRequest<AccountVerificationResponseFinal>(
    url,
    data,
  );
  return result.data;
}

export const epicPostAccountVerificationFinal = (
  action$: Observable<RpAccountVerificationActions>,
) =>
  action$.pipe(
    filter(postAccountVerificationFinal.match),
    debounceTime(250),
    map(x => x.payload),
    mergeMap(data => {
      return from(_postAccountVerificationFinal(data)).pipe(
        mergeMap((res: AccountVerificationResponseFinal) => {
          if (res?.statusCode === 200) {
            return of(postAccountVerificationFinalSuccess(res));
          }
          return of(postAccountVerificationFinalError(res));
        }),
        takeUntil(action$.pipe(filter(postAccountVerificationFinal.match))),
        catchError((error: AccountVerificationResponseFinal) => {
          return of(postAccountVerificationFinalError(error));
        }),
      );
    }),
  );
