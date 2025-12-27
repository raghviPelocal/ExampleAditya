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
import {CibilScoreResponse} from '../Constants/constants';
import {
  CreditScoreActions,
  fetchCreditScore,
  fetchedCreditScore,
  fetchedCreditScoreError,
} from './sliceRpCreditScore';
import {AxiosError} from 'axios';
import {ToastError} from '@utils/ToastUtil';

async function _getCreditScore(): Promise<CibilScoreResponse> {
  const url = `${Configs.rpOnboarding.creditScore.getCreditScore}`;
  const result = await makeGetRequest<CibilScoreResponse>(url);
  return result.data;
}

export const epicCreditScore = (action$: Observable<CreditScoreActions>) =>
  action$.pipe(
    filter(fetchCreditScore.match),
    debounceTime(250),
    map(x => x.payload),
    mergeMap(_ => {
      return from(_getCreditScore()).pipe(
        mergeMap((res: CibilScoreResponse) => {
          if (res?.statusCode === 200) {
            return of(fetchedCreditScore(res));
          }
          return of(fetchedCreditScoreError(res?.message));
        }),
        takeUntil(action$.pipe(filter(fetchCreditScore.match))),
        catchError((error: AxiosError<CibilScoreResponse>) => {
          if (error?.response?.status !== 200) {
            ToastError('This service is unavailable. Try after some time');
            return of(fetchedCreditScoreError('goBack'));
          }
          return of(fetchedCreditScoreError(error));
        }),
      );
    }),
  );
