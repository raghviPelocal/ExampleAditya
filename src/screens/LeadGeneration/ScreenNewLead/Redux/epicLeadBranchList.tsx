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
  LeadBranchActions,
  errorFetchBranch,
  errorFetchUserData,
  fetchBranch,
  fetchUserData,
  fetchedBranch,
  fetchedUserData,
} from './sliceLeadBranchList';
import {
  LeadBranchResponse,
  PayloadLeadBranch,
  PayloadUserData,
  UserDataResponse,
} from '../Constants/constants';
import axios, {AxiosError} from 'axios';
import {
  MMKVTypeData,
  StorageKeys,
  clearLoginMmkvData,
  getStorageItems,
} from '@utils/storageUtil';
import {setIsLoggedIn} from '@screens/HomeScreen/reduxEx/slice';
import {ToastError} from '@utils/ToastUtil';

async function _leadBranchList(
  data: PayloadLeadBranch,
): Promise<LeadBranchResponse> {
  const url = `${Configs.newLead.leadBranch}`;
  const result = await makePostRequest<LeadBranchResponse>(url, data);

  return result.data;
}

export const epicLeadBranchList = (action$: Observable<LeadBranchActions>) =>
  action$.pipe(
    filter(fetchBranch.match),
    debounceTime(250),
    map(x => x.payload),
    mergeMap(data => {
      return from(_leadBranchList(data)).pipe(
        mergeMap((res: LeadBranchResponse) => {
          if (res?.statusCode === 200) {
            return of(fetchedBranch(res));
          }
          return of(errorFetchBranch(res));
        }),
        takeUntil(action$.pipe(filter(fetchBranch.match))),
        catchError((error: LeadBranchResponse) => {
          return of(errorFetchBranch(error));
        }),
      );
    }),
  );

async function _fetchUserData(
  _data: PayloadUserData,
): Promise<UserDataResponse> {
  const abhflToken = getStorageItems({
    key: StorageKeys.ABHFL_TOKEN,
    typeData: MMKVTypeData.GET_STRING,
  });
  const url = `${Configs.newLead.userData}`;
  const result = await axios.post(url, _data, {
    headers: {
      Authorization: abhflToken,
    },
  });
  // const result = await makePostRequest<UserDataResponse>(url, _data});

  return result.data;
}

export const epicUserData = (action$: Observable<LeadBranchActions>) =>
  action$.pipe(
    filter(fetchUserData.match),
    debounceTime(250),
    map(x => x.payload),
    mergeMap(data => {
      return from(_fetchUserData(data)).pipe(
        mergeMap((res: UserDataResponse) => {
          if (res?.statusCode === 200) {
            return of(fetchedUserData(res));
          }
          return of(errorFetchUserData(res));
        }),
        takeUntil(action$.pipe(filter(fetchUserData.match))),
        catchError((error: AxiosError<UserDataResponse>) => {
          if (error?.response?.status === 401) {
            clearLoginMmkvData();
            ToastError('Session timeout.');
            return of(setIsLoggedIn(false));
          }
          return of(errorFetchUserData(error?.response?.message));
        }),
      );
    }),
  );
