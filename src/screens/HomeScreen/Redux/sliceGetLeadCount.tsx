import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {AxiosError} from 'axios';
import {
  CarouselResponse,
  initialStateGetLeadCount,
  ResponseGetDashboard,
  ResponseGetLeadCount,
  StoryApiResponse,
  viewStoryRequest,
} from '../Constants/constants';

const initialState: initialStateGetLeadCount = {
  isLoadingGetLeadCount: false,
  dataGetGetLeadCount: undefined,
  errorGetGetLeadCount: '',
  dataGetDashboard: undefined,
  errorGetDashboard: '',
  isLoadingGetDashboard: false,
  dataCarousels: undefined,
  errorCarousels: '',
  isLoadingCarousels: false,
  dataStories: undefined,
  errorStories: '',
  isLoadingStories: false,
  isViewStory: false,
  dataViewStory: undefined,
  errorViewStory: '',
};

const sliceGetLeadCount = createSlice({
  name: 'sliceGetLeadCount',
  initialState,
  reducers: {
    fetchGetLeadCount(state) {
      return {
        ...state,
        isLoadingGetLeadCount: true,
        errorGetLeadCount: '',
      };
    },
    fetchedGetLeadCount(state, action: PayloadAction<ResponseGetLeadCount>) {
      return {
        ...state,
        isLoadingGetLeadCount: false,
        dataGetGetLeadCount: action.payload,
      };
    },
    errorFetchingGetLeadCount(
      state,
      action: PayloadAction<AxiosError<ResponseGetLeadCount> | string>,
    ) {
      return {
        ...state,
        isLoadingGetLeadCount: false,
        errorGetLeadCount:
          typeof action.payload === 'string' ? action.payload : '',
      };
    },
    //
    fetchGetDashboard(state) {
      return {
        ...state,
        isLoadingGetDashboard: true,
        errorGetDashboard: '',
      };
    },
    fetchedGetDashboard(state, action: PayloadAction<ResponseGetDashboard>) {
      return {
        ...state,
        isLoadingGetDashboard: false,
        dataGetDashboard: action.payload,
      };
    },
    errorFetchingGetDashboard(
      state,
      action: PayloadAction<AxiosError<ResponseGetDashboard> | string>,
    ) {
      return {
        ...state,
        isLoadingGetDashboard: false,
        errorGetDashboard:
          typeof action.payload === 'string' ? action.payload : '',
      };
    },

    clearGetLeadCountData(state) {
      return {
        ...state,
        isLoadingGetLeadCount: false,
        dataGetLeadCount: undefined,
        errorGetLeadCount: '',
        dataGetDashboard: undefined,
        errorGetDashboard: '',
        isLoadingGetDashboard: false,
      };
    },
    // carousels
    fetchCarousels(state) {
      return {
        ...state,
        isLoadingCarousels: true,
        errorCarousels: '',
      };
    },
    fetchedCarousels(state, action: PayloadAction<CarouselResponse>) {
      return {
        ...state,
        isLoadingCarousels: false,
        dataCarousels: action.payload,
      };
    },
    errorFetchingCarousels(
      state,
      action: PayloadAction<AxiosError<CarouselResponse> | string>,
    ) {
      return {
        ...state,
        isLoadingCarousels: false,
        errorCarousels:
          typeof action.payload === 'string' ? action.payload : '',
      };
    },
    // stories
    fetchStories(state) {
      return {
        ...state,
        isLoadingStories: true,
        errorStories: '',
      };
    },
    fetchedStories(state, action: PayloadAction<StoryApiResponse>) {
      return {
        ...state,
        isLoadingStories: false,
        dataStories: action.payload,
      };
    },
    errorFetchingStories(
      state,
      action: PayloadAction<AxiosError<StoryApiResponse> | string>,
    ) {
      return {
        ...state,
        isLoadingStories: false,
        errorStories: typeof action.payload === 'string' ? action.payload : '',
      };
    },
    //
    viewStory(state, _action: PayloadAction<viewStoryRequest>) {
      return {
        ...state,
        isViewStory: true,
        errorViewStory: '',
      };
    },
    viewedStory(state, action: PayloadAction<StoryApiResponse>) {
      return {
        ...state,
        isViewStory: false,
        dataViewStory: action.payload,
      };
    },
    errorViewStory(
      state,
      action: PayloadAction<AxiosError<StoryApiResponse> | string>,
    ) {
      return {
        ...state,
        isViewStory: false,
        errorViewStory:
          typeof action.payload === 'string' ? action.payload : '',
      };
    },
  },
});

export const reducerGetLeadCount = sliceGetLeadCount.reducer;
export const {
  fetchGetLeadCount,
  fetchedGetLeadCount,
  errorFetchingGetLeadCount,
  clearGetLeadCountData,
  errorFetchingGetDashboard,
  fetchGetDashboard,
  fetchedGetDashboard,
  fetchCarousels,
  fetchedCarousels,
  errorFetchingCarousels,
  fetchStories,
  fetchedStories,
  errorFetchingStories,
  viewStory,
  viewedStory,
  errorViewStory,
} = sliceGetLeadCount.actions;

export type ActionGetLeadCount =
  | ReturnType<typeof fetchGetLeadCount>
  | ReturnType<typeof fetchedGetLeadCount>
  | ReturnType<typeof errorFetchingGetLeadCount>
  | ReturnType<typeof clearGetLeadCountData>
  | ReturnType<typeof errorFetchingGetDashboard>
  | ReturnType<typeof fetchGetDashboard>
  | ReturnType<typeof fetchedGetDashboard>
  | ReturnType<typeof fetchCarousels>
  | ReturnType<typeof fetchedCarousels>
  | ReturnType<typeof errorFetchingCarousels>
  | ReturnType<typeof fetchStories>
  | ReturnType<typeof fetchedStories>
  | ReturnType<typeof errorFetchingStories>
  | ReturnType<typeof viewStory>
  | ReturnType<typeof viewedStory>
  | ReturnType<typeof errorViewStory>;
