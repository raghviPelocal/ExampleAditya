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
  GetBusinessListResponse,
  GetBusinessSMResponse,
  PostBusinessLocationRequest,
  PostBusinessLocationResponse,
} from '../Constants/constants';
import {
  BusinessLocationActions,
  fetchBusinessLocation,
  fetchedBusinessLocation,
  fetchedBusinessLocationError,
  postBusinessLocation,
  postBusinessLocationError,
  postBusinessLocationSuccess,
  fetchSM,
  fetchedSMSuccess,
  fetchedSMError
} from './sliceRpBusinessLocation';

async function _postBusinessLocation(
  data: PostBusinessLocationRequest,
): Promise<PostBusinessLocationResponse> {
  const url = `${Configs.rpOnboarding.businessLocation.postBusinessLocation}`;
  const result = await makePostRequest<PostBusinessLocationResponse>(url, data);
  return result.data;
}

export const epicPostBusinessLocation = (
  action$: Observable<BusinessLocationActions>,
) =>
  action$.pipe(
    filter(postBusinessLocation.match),
    debounceTime(250),
    map(x => x.payload),
    mergeMap(data => {
      return from(_postBusinessLocation(data)).pipe(
        mergeMap((res: PostBusinessLocationResponse) => {
          if (res?.statusCode === 200) {
            return of(postBusinessLocationSuccess(res));
          }
          return of(postBusinessLocationError(res));
        }),
        takeUntil(action$.pipe(filter(postBusinessLocation.match))),
        catchError((error: PostBusinessLocationResponse) => {
          return of(postBusinessLocationError(error));
        }),
      );
    }),
  );

async function _fetchBusinessLocation(
  pinCode: number,
): Promise<GetBusinessListResponse> {
  const url = `${Configs.rpOnboarding.businessLocation.getBusinessLocationList}`;
  const body = {
    pincode: pinCode,
  };
  const result = await makePostRequest<GetBusinessListResponse>(url, body);
  return result.data;
}

export const epicFetchBusinessLocation = (
  action$: Observable<BusinessLocationActions>,
) =>
  action$.pipe(
    filter(fetchBusinessLocation.match),
    debounceTime(250),
    map(x => x.payload),
    mergeMap(pinCode => {
      return from(_fetchBusinessLocation(pinCode)).pipe(
        mergeMap((res: GetBusinessListResponse) => {
          if (res?.statusCode === 200) {
            return of(fetchedBusinessLocation(res));
          }
          return of(fetchedBusinessLocationError(res));
        }),
        takeUntil(action$.pipe(filter(fetchBusinessLocation.match))),
        catchError((error: GetBusinessListResponse) => {
          return of(fetchedBusinessLocationError(error));
        }),
      );
    }),
  );

  async function _fetchSM(employeeCode: string): Promise<GetBusinessSMResponse> {
    const url = `${Configs.newLead.fetchSM}`;
    const body = { employee_code: employeeCode, rp_code: '', branch_code: '', };
    const result = await makePostRequest<GetBusinessSMResponse>(url, body);
    return result.data;
  }
  
  export const epicFetchSM = (action$: Observable<BusinessLocationActions>) =>
    action$.pipe(
      filter(fetchSM.match),
      debounceTime(250),
      map(action => action.payload),
      mergeMap(employeeCode =>
        from(_fetchSM(employeeCode)).pipe(
          mergeMap((res: any) => {
            if (res?.statusCode === 200) {
              return of(fetchedSMSuccess(res));
            }
            return of(fetchedSMError(res.message || 'Unknown Error')); 
          }),
          takeUntil(action$.pipe(filter(fetchSM.match))),
          catchError((error: any) =>
            of(fetchedSMError(error?.message || 'An error occurred')) 
          )
        )
      )
    );
  
  
  
