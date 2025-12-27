// screens/ApplicantDetails/Redux/epicCaApplicantBankList.ts
import { Observable, from, of } from 'rxjs';
import { catchError, debounceTime, filter, map, mergeMap, takeUntil } from 'rxjs/operators';
import {
  fetchCaApplicantBankList,
  fetchedCaApplicantBankList,
  errorFetchingCaApplicantBankList,
  CaApplicantBankListActions,
  CaApplicantBankListRequest,
  CaApplicantBankListResponse,
} from './sliceCaApplicantBankList';

import { makeGetRequest } from '@services/network/interceptor'; // same place as makePostRequest/makePatchRequest

async function _getBankList({ lead_id }: CaApplicantBankListRequest): Promise<CaApplicantBankListResponse> {
  const url = `https://finversedev.adityabirlacapital.com/api/v1/partner-ship/ca-applicant-bank/list?lead_id=${lead_id}`;
  const res = await makeGetRequest<CaApplicantBankListResponse>(url);
  return res.data;
}

export const epicCaApplicantBankList = (actions$: Observable<CaApplicantBankListActions>) =>
  actions$.pipe(
    filter(fetchCaApplicantBankList.match),
    debounceTime(200),
    map(a => a.payload),
    mergeMap((payload: CaApplicantBankListRequest) =>
      from(_getBankList(payload)).pipe(
        mergeMap((res: CaApplicantBankListResponse) => {
          if (res?.statusCode === 200) return of(fetchedCaApplicantBankList(res));
          return of(errorFetchingCaApplicantBankList(res?.message || 'Failed to fetch bank list'));
        }),
        // cancel if a new fetch starts
        takeUntil(actions$.pipe(filter(fetchCaApplicantBankList.match))),
        catchError((err: any) => of(errorFetchingCaApplicantBankList(err?.message || 'API Error')))
      )
    )
  );
