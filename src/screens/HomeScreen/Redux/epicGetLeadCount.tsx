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

import {AxiosError} from 'axios';
import {
  ActionGetLeadCount,
  errorFetchingCarousels,
  errorFetchingGetDashboard,
  errorFetchingGetLeadCount,
  errorFetchingStories,
  errorViewStory,
  fetchCarousels,
  fetchGetDashboard,
  fetchGetLeadCount,
  fetchStories,
  fetchedCarousels,
  fetchedGetDashboard,
  fetchedGetLeadCount,
  fetchedStories,
  viewStory,
  viewedStory,
} from './sliceGetLeadCount';
import {
  CarouselResponse,
  ResponseGetDashboard,
  ResponseGetLeadCount,
  StoryApiResponse,
  viewStoryRequest,
} from '../Constants/constants';
import {MMKVTypeData, StorageKeys, getStorageItems} from '@utils/storageUtil';

async function _fetchGetLeadCount(): Promise<ResponseGetLeadCount> {
  const url = `${Configs.newLead.leadCount}`;
  const result = await makeGetRequest<ResponseGetLeadCount>(url);
  return result.data;
}

export const epicGetLeadCount = (action$: Observable<ActionGetLeadCount>) =>
  action$.pipe(
    filter(fetchGetLeadCount.match),
    debounceTime(250),
    map(x => x.payload),
    mergeMap(_data => {
      return from(_fetchGetLeadCount()).pipe(
        mergeMap((res: ResponseGetLeadCount) => {
          if (res?.statusCode === 200) {
            return of(fetchedGetLeadCount(res));
          }
          return of(errorFetchingGetLeadCount(res.message));
        }),
        takeUntil(action$.pipe(filter(fetchGetLeadCount.match))),
        catchError((error: AxiosError<ResponseGetLeadCount>) => {
          return of(errorFetchingGetLeadCount(error));
        }),
      );
    }),
  );

async function _fetchGetDashboard(): Promise<ResponseGetDashboard> {
  const url = `${Configs.auth.getDashboardData}`;
  const abhflToken = getStorageItems({
    key: StorageKeys.ABHFL_TOKEN,
    typeData: MMKVTypeData.GET_STRING,
  });
  const result = await makePostRequest<ResponseGetDashboard>(url, {
    abhfl_token: abhflToken,
  });
  return result.data;
}

export const epicGetDashboard = (action$: Observable<ActionGetLeadCount>) =>
  action$.pipe(
    filter(fetchGetDashboard.match),
    debounceTime(250),
    map(x => x.payload),
    mergeMap(_data => {
      return from(_fetchGetDashboard()).pipe(
        mergeMap((res: ResponseGetDashboard) => {
          if (res?.statusCode === 200) {
            return of(fetchedGetDashboard(res));
          }
          return of(errorFetchingGetDashboard(res.message));
        }),
        takeUntil(action$.pipe(filter(fetchGetDashboard.match))),
        catchError((error: AxiosError<ResponseGetDashboard>) => {
          return of(
            errorFetchingGetDashboard(error?.response?.data?.message ?? ''),
          );
        }),
      );
    }),
  );

// carousel epic
async function _fetchCarousels(): Promise<CarouselResponse> {
  const url = `${Configs.auth.getCarouselData}`;
  const result = await makeGetRequest<CarouselResponse>(url);
  return result.data;
}

export const epicGetCarousel = (action$: Observable<ActionGetLeadCount>) =>
  action$.pipe(
    filter(fetchCarousels.match),
    debounceTime(250),
    map(x => x.payload),
    mergeMap(() => {
      return from(_fetchCarousels()).pipe(
        mergeMap((res: CarouselResponse) => {
          if (res?.statusCode === 200) {
            return of(fetchedCarousels(res));
          }
          return of(errorFetchingCarousels(res.message));
        }),
        takeUntil(action$.pipe(filter(fetchCarousels.match))),
        catchError((error: AxiosError<CarouselResponse>) => {
          return of(
            errorFetchingCarousels(error?.response?.data?.message ?? ''),
          );
        }),
      );
    }),
  );

// stories home
async function _fetchStories(): Promise<StoryApiResponse> {
  const url = `${Configs.auth.getStoryData}`;
  const result = await makeGetRequest<StoryApiResponse>(url);
  return result.data;
}

export const epicGetStories = (action$: Observable<ActionGetLeadCount>) =>
  action$.pipe(
    filter(fetchStories.match),
    debounceTime(250),
    map(x => x.payload),
    mergeMap(() => {
      return from(_fetchStories()).pipe(
        mergeMap((res: StoryApiResponse) => {
          if (res?.statusCode === 200) {
            return of(fetchedStories(res));
          }
          return of(errorFetchingStories(res.message));
        }),
        takeUntil(action$.pipe(filter(fetchStories.match))),
        catchError((error: AxiosError<StoryApiResponse>) => {
          return of(errorFetchingStories(error?.response?.data?.message ?? ''));
        }),
      );
    }),
  );
async function _fetchViewStories(
  _data: viewStoryRequest,
): Promise<StoryApiResponse> {
  const url = `${Configs.auth.viewedStory}/${_data.story_id}`;
  const result = await makePostRequest<StoryApiResponse>(url, _data);
  return result.data;
}

export const epicGetViewStories = (action$: Observable<ActionGetLeadCount>) =>
  action$.pipe(
    filter(viewStory.match),
    debounceTime(250),
    map(x => x.payload),
    mergeMap(_data => {
      return from(_fetchViewStories(_data)).pipe(
        mergeMap((res: StoryApiResponse) => {
          if (res?.statusCode === 200) {
            return of(viewedStory(res));
          }
          return of(errorViewStory(res.message));
        }),
        takeUntil(action$.pipe(filter(fetchStories.match))),
        catchError((error: AxiosError<StoryApiResponse>) => {
          return of(errorViewStory(error?.response?.data?.message ?? ''));
        }),
      );
    }),
  );
