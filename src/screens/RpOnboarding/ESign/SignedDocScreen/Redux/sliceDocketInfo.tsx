import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {AxiosError} from 'axios';
import {
  initialStateSignedDocScreen,
  RequestGetDocketInfo,
  ResponseGetDocketInfo,
} from '../Constants/constants';

const initialState: initialStateSignedDocScreen = {
  isLoadingGetDocketInfo: false,
  dataGetDocketInfo: undefined,
  errorGetDocketInfo: '',
};

const sliceSignedDocScreen = createSlice({
  name: 'sliceSignedDocScreen',
  initialState,
  reducers: {
    fetchGetDocketInfo(state, _action: PayloadAction<RequestGetDocketInfo>) {
      return {
        ...state,
        isLoadingGetDocketInfo: true,
        errorGetDocketInfo: '',
      };
    },
    fetchedGetDocketInfo(state, action: PayloadAction<ResponseGetDocketInfo>) {
      return {
        ...state,
        isLoadingGetDocketInfo: false,
        dataGetDocketInfo: action.payload,
      };
    },
    errorFetchingGetDocketInfo(
      state,
      action: PayloadAction<AxiosError<ResponseGetDocketInfo> | string>,
    ) {
      return {
        ...state,
        isLoadingGetDocketInfo: false,
        errorGetDocketInfo:
          typeof action.payload === 'string' ? action.payload : '',
      };
    },
    clearGetDocketInfoData(state) {
      return {
        ...state,
        isLoadingGetDocketInfo: false,
        dataGetDocketInfo: undefined,
        errorGetDocketInfo: '',
      };
    },
  },
});

export const reducerSignedDocScreen = sliceSignedDocScreen.reducer;
export const {
  fetchGetDocketInfo,
  fetchedGetDocketInfo,
  errorFetchingGetDocketInfo,
  clearGetDocketInfoData,
} = sliceSignedDocScreen.actions;

export type EsignSignedDocScreen =
  | ReturnType<typeof fetchGetDocketInfo>
  | ReturnType<typeof fetchedGetDocketInfo>
  | ReturnType<typeof errorFetchingGetDocketInfo>
  | ReturnType<typeof clearGetDocketInfoData>;
