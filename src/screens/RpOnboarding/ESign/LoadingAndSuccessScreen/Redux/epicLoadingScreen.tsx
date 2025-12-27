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

import {makeGetRequest, makePostRequest} from '@services/network/interceptor';

import {Configs} from '@services/network/Config';

import axios, {AxiosError} from 'axios';
import {
  ActionLoadingScreen,
  createAbhflUser,
  createdAbhflUser,
  errorCreateAbhflUser,
  errorFetchingGetUserInfo,
  errorFetchingGetUserInfoFinal,
  fetchGetUserInfo,
  fetchGetUserInfoFinal,
  fetchedGetUserInfo,
  fetchedGetUserInfoFinal,
} from './sliceLoadingScreen';
import {
  CreateUserAbhflResponse,
  RequestGetUserInfo,
  ResponseGetUserInfo,
  abhflUserRequest,
} from '../Constants/constants';
import {MMKVTypeData, StorageKeys, getStorageItems} from '@utils/storageUtil';
import Config from 'react-native-config';
import {debugLog} from '@utils/LogUtils';

async function _fetchGetUserInfo(
  _data: RequestGetUserInfo,
): Promise<ResponseGetUserInfo> {
  const id = getStorageItems({
    key: StorageKeys.USER_ID,
    typeData: MMKVTypeData.GET_NUMBER,
  });
  const url = `${Configs.user.getUserId}${id}`;
  const result = await makeGetRequest<ResponseGetUserInfo>(url);
  return result.data;
}

export const epicGetUserInfo = (action$: Observable<ActionLoadingScreen>) =>
  action$.pipe(
    filter(fetchGetUserInfo.match),
    debounceTime(250),
    map(x => x.payload),
    mergeMap(data => {
      return from(_fetchGetUserInfo(data)).pipe(
        mergeMap((res: ResponseGetUserInfo) => {
          if (res?.statusCode === 200) {
            return of(fetchedGetUserInfo(res));
          }
          return of(errorFetchingGetUserInfo(res.message));
        }),
        takeUntil(action$.pipe(filter(fetchGetUserInfo.match))),
        catchError((error: AxiosError<ResponseGetUserInfo>) => {
          return of(errorFetchingGetUserInfo(error));
        }),
      );
    }),
  );

async function _fetchGetUserInfoFinal(): Promise<ResponseGetUserInfo> {
  const url = `${Configs.user.getUserIdFinal}`;
  const result = await makePostRequest<ResponseGetUserInfo>(url);
  return result.data;
}

export const epicGetUserInfoFinal = (
  action$: Observable<ActionLoadingScreen>,
) =>
  action$.pipe(
    filter(fetchGetUserInfoFinal.match),
    debounceTime(250),
    map(x => x.payload),
    mergeMap(() => {
      return from(_fetchGetUserInfoFinal()).pipe(
        mergeMap((res: ResponseGetUserInfo) => {
          if (res?.statusCode === 200) {
            return of(fetchedGetUserInfoFinal(res));
          }
          return of(errorFetchingGetUserInfoFinal(res.message));
        }),
        takeUntil(action$.pipe(filter(fetchGetUserInfoFinal.match))),
        catchError((error: AxiosError<ResponseGetUserInfo>) => {
          return of(errorFetchingGetUserInfoFinal(error));
        }),
      );
    }),
  );

// create user in abhfl portal
// {
//   email: data.email,
//   first_name: data.first_name,
//   last_name: data.last_name,
//   role: data.role,
// }

export async function _createAbhflUser(data: abhflUserRequest) {
  const url = `${Configs.user.createUserAbhfl}`;
  const result = await axios.post(url, data, {
    // headers: {
    //   'X-Secret-Key': Config.ABHFL_USER_SEC_KEY,
    // },
  });
  debugLog(JSON.stringify(result));
  return result;
}

export const epicCreateAbhflUser = (action$: Observable<ActionLoadingScreen>) =>
  action$.pipe(
    filter(createAbhflUser.match),
    debounceTime(250),
    map(x => x.payload),
    mergeMap(data => {
      return from(_createAbhflUser(data)).pipe(
        mergeMap(res => {
          if (res?.status === 200) {
            return of(createdAbhflUser(res.data));
          }
          return of(errorCreateAbhflUser(res.data.message));
        }),
        takeUntil(action$.pipe(filter(createAbhflUser.match))),
        catchError((error: AxiosError<CreateUserAbhflResponse>) => {
          return of(errorCreateAbhflUser(error));
        }),
      );
    }),
  );
