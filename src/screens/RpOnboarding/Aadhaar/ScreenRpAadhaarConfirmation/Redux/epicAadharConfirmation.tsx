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
import {rpInfoResponse} from '../Constants/constants';
import {
  RpAadharConfirmationActions,
  errorSendAadharConfirmation,
  sendAadharConfirmation,
  sentAadharConfirmation,
} from './sliceAadharConfirmation';

// initiate e-kyc
async function _sendAadharConfirmation(): Promise<rpInfoResponse> {
  const url = `${Configs.rpOnboarding.rpInfo.rpInfo}`;
  const result = await makeGetRequest<rpInfoResponse>(url);
  return result.data;
}
export const sendAadharConfirmationEpic = (
  action$: Observable<RpAadharConfirmationActions>,
) =>
  action$.pipe(
    filter(sendAadharConfirmation.match),
    debounceTime(250),
    map(x => x.payload),
    mergeMap(_data => {
      return from(_sendAadharConfirmation()).pipe(
        mergeMap((res: rpInfoResponse) => {
          if (res?.statusCode === 200) {
            return of(sentAadharConfirmation(res));
          }
          return of(errorSendAadharConfirmation(res));
        }),
        takeUntil(action$.pipe(filter(sendAadharConfirmation.match))),
        catchError((error: rpInfoResponse) => {
          return of(errorSendAadharConfirmation(error));
        }),
      );
    }),
  );
