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

import {Configs} from '@services/network/Config';
import {UploadSelfieResponse} from '../Constants/constants';
import {
  UploadSelfieActions,
  errorUploadingSelfie,
  uploadSelfie,
  uploadingSelfie,
} from './sliceUploadSelfie';
import {MMKVTypeData, StorageKeys, getStorageItems} from '@utils/storageUtil';

export async function _uploadSelfie(data: FormData) {
  let response;
  const url = `${Configs.rpOnboarding.selfie.uploadSelfie}`;
  const token = getStorageItems({
    key: StorageKeys.RP_TOKEN,
    typeData: MMKVTypeData.GET_STRING,
  });
  await fetch(url, {
    method: 'post',
    headers: {
      Accept: 'application/x-www-form-urlencoded',
      Authorization: `Bearer ${token}`,
    },
    body: data,
  })
    .then(res => res.json())
    .then(res => {
      response = res;
    })
    .catch(error => {
      const errorObject = {
        code: 201,
        message: 'Failure',
        data: error,
      };
      response = errorObject;
    });
  return response;
}

export const epicUploadSelfie = (action$: Observable<UploadSelfieActions>) =>
  action$.pipe(
    filter(uploadSelfie.match),
    debounceTime(250),
    map(x => x.payload),
    mergeMap(data => {
      const formData = new FormData();
      formData.append('user_profile', data.user_profile);
      return from(_uploadSelfie(formData)).pipe(
        mergeMap((res: UploadSelfieResponse) => {
          if (res?.statusCode === 200) {
            return of(uploadingSelfie(res));
          }
          return of(errorUploadingSelfie(res));
        }),
        takeUntil(action$.pipe(filter(uploadSelfie.match))),
        catchError((error: UploadSelfieResponse) => {
          return of(errorUploadingSelfie(error));
        }),
      );
    }),
  );
