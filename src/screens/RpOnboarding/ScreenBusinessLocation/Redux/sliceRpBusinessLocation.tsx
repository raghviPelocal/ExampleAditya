import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {
  GetBusinessListResponse,
  initialStateBusinessLocation,
  PostBusinessLocationRequest,
  PostBusinessLocationResponse,
} from '../Constants/constants';

const initialState: initialStateBusinessLocation = {
  isLoading: false,
  isPostingBusinessLocation: false,
  postBusinessLocationData: undefined,
  postBusinessLocationError: '',
  locationValue: undefined,
  locationValueError: '',
  isFetchingSM: false,
  fetchSMError: '',
  fetchSMData: undefined,
};

const sliceRpBusinessLocation = createSlice({
  name: 'sliceRpBusinessLocation',
  initialState,
  reducers: {
    postBusinessLocation(
      state,
      _action: PayloadAction<PostBusinessLocationRequest>,
    ) {
      return {
        ...state,
        isPostingBusinessLocation: true,
      };
    },
    postBusinessLocationSuccess(
      state,
      action: PayloadAction<PostBusinessLocationResponse>,
    ) {
      return {
        ...state,
        isPostingBusinessLocation: false,
        postBusinessLocationData: action.payload,
      };
    },
    postBusinessLocationError(
      state,
      action: PayloadAction<PostBusinessLocationResponse>,
    ) {
      return {
        ...state,
        isPostingBusinessLocation: false,
        postBusinessLocationError: action.payload.message,
      };
    },

    fetchBusinessLocation(
      state,
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      action: PayloadAction<number>,
    ) {
      return {
        ...state,
        isLoading: true,
      };
    },
    fetchedBusinessLocation(
      state,
      action: PayloadAction<GetBusinessListResponse>,
    ) {
      return {
        ...state,
        isLoading: false,
        locationValue: action.payload,
      };
    },
    fetchedBusinessLocationError(
      state,
      action: PayloadAction<GetBusinessListResponse>,
    ) {
      return {
        ...state,
        isLoading: false,
        locationValueError: action.payload.message,
      };
    },
    fetchSM(state, action: PayloadAction<string>) {
      return {
        ...state,
        isFetchingSM: true,
        fetchSMError: '',
        fetchSMData: undefined,
      };
    },
    fetchedSMSuccess(state, action: PayloadAction<any>) {
      return {
        ...state,
        isFetchingSM: false,
        fetchSMData: action.payload,
      };
    },
    fetchedSMError(state, action: PayloadAction<string>) {
      return {
        ...state,
        isFetchingSM: false,
        fetchSMError: action?.payload || '',
      };
    },

    clearBusinessLocationData(state) {
      return {
        ...state,
        isLoading: false,
        isPostingBusinessLocation: false,
        postBusinessLocationData: undefined,
        postBusinessLocationError: '',
        locationValue: undefined,
        locationValueError: '',
        fetchSMData: undefined
      };
    },
  },
});

export const reducerRpBusinessLocation = sliceRpBusinessLocation.reducer;
export const {
  postBusinessLocation,
  postBusinessLocationSuccess,
  postBusinessLocationError,
  clearBusinessLocationData,
  fetchBusinessLocation,
  fetchedBusinessLocation,
  fetchedBusinessLocationError,
  fetchSM,
  fetchedSMSuccess,
  fetchedSMError,
} = sliceRpBusinessLocation.actions;

export type BusinessLocationActions =
  | ReturnType<typeof postBusinessLocation>
  | ReturnType<typeof postBusinessLocationSuccess>
  | ReturnType<typeof postBusinessLocationError>
  | ReturnType<typeof clearBusinessLocationData>
  | ReturnType<typeof fetchBusinessLocation>
  | ReturnType<typeof fetchedBusinessLocation>
  | ReturnType<typeof fetchSM>
  | ReturnType<typeof fetchedSMSuccess>
  | ReturnType<typeof fetchedSMError>
  | ReturnType<typeof fetchedBusinessLocationError>;
