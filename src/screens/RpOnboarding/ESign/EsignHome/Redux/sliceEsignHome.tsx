import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {AxiosError} from 'axios';
import {
  initialStateReqStampPaper,
  ResponseGetSignedPdf,
} from '../Constants/constants';

const initialState: initialStateReqStampPaper = {
  isLoadingGetSignedPdf: false,
  dataGetSignedPdf: undefined,
  errorGetSignedPdf: '',
};

const sliceEsignHome = createSlice({
  name: 'sliceEsignHome',
  initialState,
  reducers: {
    fetchGetSignedPdf(state) {
      return {
        ...state,
        isLoadingGetSignedPdf: true,
        errorGetSignedPdf: '',
      };
    },
    fetchedGetSignedPdf(state, action: PayloadAction<ResponseGetSignedPdf>) {
      return {
        ...state,
        isLoadingGetSignedPdf: false,
        dataGetSignedPdf: action.payload,
      };
    },
    errorFetchingGetSignedPdf(
      state,
      action: PayloadAction<AxiosError<ResponseGetSignedPdf> | string>,
    ) {
      return {
        ...state,
        isLoadingGetSignedPdf: false,
        errorGetSignedPdf:
          typeof action.payload === 'string' ? action.payload : '',
      };
    },
    clearGetSignedPdfData(state) {
      return {
        ...state,
        isLoadingGetSignedPdf: false,
        dataGetSignedPdf: undefined,
        errorGetSignedPdf: '',
      };
    },
  },
});

export const reducerEsignHome = sliceEsignHome.reducer;
export const {
  fetchGetSignedPdf,
  fetchedGetSignedPdf,
  errorFetchingGetSignedPdf,
  clearGetSignedPdfData,
} = sliceEsignHome.actions;

export type EsignHomeActions =
  | ReturnType<typeof fetchGetSignedPdf>
  | ReturnType<typeof fetchedGetSignedPdf>
  | ReturnType<typeof errorFetchingGetSignedPdf>
  | ReturnType<typeof clearGetSignedPdfData>;
