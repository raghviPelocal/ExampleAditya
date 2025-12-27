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
import { makePostRequest } from '@services/network/interceptor';

import {
  fetchCaApplicantProfile,
  fetchedCaApplicantProfile,
  errorFetchingCaApplicantProfile,
  ApplicantProfileActions,
  ApplicantProfileRequest,
  ApplicantProfileResponse,
} from './sliceCaApplicantProfile';

const URL = 'https://finversedev.adityabirlacapital.com//api/v1/partner-ship/applicant/info';

async function _sendApplicantProfile(
  data: ApplicantProfileRequest
): Promise<ApplicantProfileResponse> {
  const result = await makePostRequest<ApplicantProfileResponse>(URL, data);
  return result.data; 
}

export const epicCaApplicantProfile = (action$: Observable<ApplicantProfileActions>) =>
  action$.pipe(
    filter(fetchCaApplicantProfile.match),
    debounceTime(200),
    map(a => a.payload),
    mergeMap(payload =>
      from(_sendApplicantProfile(payload)).pipe(
        mergeMap((res: ApplicantProfileResponse) => {
          if (res?.statusCode === 200) {
            return of(fetchedCaApplicantProfile(res));
          }
          return of(
            errorFetchingCaApplicantProfile(res?.message || 'Failed to fetch applicant profile')
          );
        }),
        takeUntil(action$.pipe(filter(fetchCaApplicantProfile.match))),
        catchError((err: any) =>
          of(errorFetchingCaApplicantProfile(err?.message || 'API Error'))
        )
      )
    )
  );
