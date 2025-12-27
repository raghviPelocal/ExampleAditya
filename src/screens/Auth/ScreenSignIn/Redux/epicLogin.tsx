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
import {
  GetDashboardDataResponse,
  LoginResponse,
  RequestGetDashboardData,
  ResponseGetToken,
} from '../Constants/constants';
import {
  LoginActions,
  errorGetDashboardData,
  fetchGetDashboardData,
  fetchLogin,
  fetchToken,
  fetchedGetDashboardData,
  fetchedLogin,
  fetchedLoginError,
  fetchedToken,
  fetchedTokenError,
} from './sliceLogin';
import {MMKVTypeData, StorageKeys, getStorageItems} from '@utils/storageUtil';
import Config from 'react-native-config';

async function _getToken(): Promise<ResponseGetToken> {
  const code = getStorageItems({
    key: StorageKeys.LOGIN_CODE,
    typeData: MMKVTypeData.GET_STRING,
  });

  const url = Config.TOKEN_URL1 + code + Config.REDIRECT_URL;
  const result = await makeGetRequest<ResponseGetToken>(url);
  return result.data;
}

export const epicToken = (action$: Observable<LoginActions>) =>
  action$.pipe(
    filter(fetchToken.match),
    debounceTime(250),
    map(x => x.payload),
    mergeMap(_ => {
      return from(_getToken()).pipe(
        mergeMap((res: ResponseGetToken) => {
          if (res?._id) {
            return of(fetchLogin({code: res._id}), fetchedToken(res));
          }
          return of(fetchedTokenError(res));
        }),
        takeUntil(action$.pipe(filter(fetchToken.match))),
        catchError((error: ResponseGetToken) => {
          return of(fetchedTokenError(error));
        }),
      );
    }),
  );

async function _getLogin(code: string): Promise<LoginResponse> {
  const url = Config.TOKEN_URL2 + code;
  const result = await makeGetRequest<LoginResponse>(url);
  return result.data;
}

export const epicLogin = (action$: Observable<LoginActions>) =>
  action$.pipe(
    filter(fetchLogin.match),
    debounceTime(250),
    map(x => x.payload),
    mergeMap(data => {
      return from(_getLogin(data?.code)).pipe(
        mergeMap((res: LoginResponse) => {
          if (res?.statusCode === 200) {
            return of(fetchedLogin(res));
          }
          return of(fetchedLoginError(res));
        }),
        takeUntil(action$.pipe(filter(fetchLogin.match))),
        catchError((error: LoginResponse) => {
          return of(fetchedLoginError(error));
        }),
      );
    }),
  );

async function _getDashboardData(
  data: RequestGetDashboardData,
): Promise<GetDashboardDataResponse> {
  const BASE_URL = Config.BASE_URL;
  const url = `${BASE_URL}/auth/getsinginToken`;
  const result = await makePostRequest<GetDashboardDataResponse>(
    url ?? '',
    data,
  );
  return result.data;
}

export const epicDashboardData = (action$: Observable<LoginActions>) =>
  action$.pipe(
    filter(fetchGetDashboardData.match),
    debounceTime(250),
    map(x => x.payload),
    mergeMap(data => {
      return from(_getDashboardData(data)).pipe(
        mergeMap((res: GetDashboardDataResponse) => {
          if (res?.statusCode === 200) {
            return of(fetchedGetDashboardData(res));
          }
          return of(fetchedGetDashboardData(res));
        }),
        takeUntil(action$.pipe(filter(fetchGetDashboardData.match))),
        catchError((error: GetDashboardDataResponse) => {
          return of(errorGetDashboardData(error));
        }),
      );
    }),
  );
