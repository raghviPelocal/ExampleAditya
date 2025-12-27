import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {AxiosError} from 'axios';
import {
  initialStatePDFViewer,
  RequestGetSignedDocument,
  ResponseGetSignedDocument,
} from '../Constants/constants';

const initialState: initialStatePDFViewer = {
  isLoadingGetSignedDocument: false,
  dataGetSignedDocument: undefined,
  errorGetSignedDocument: '',
};

const slicePDFViewer = createSlice({
  name: 'slicePDFViewer',
  initialState,
  reducers: {
    fetchGetSignedDocument(
      state,
      _action: PayloadAction<RequestGetSignedDocument>,
    ) {
      return {
        ...state,
        isLoadingGetSignedDocument: true,
        errorGetSignedDocument: '',
      };
    },
    fetchedGetSignedDocument(
      state,
      action: PayloadAction<ResponseGetSignedDocument>,
    ) {
      return {
        ...state,
        isLoadingGetSignedDocument: false,
        dataGetSignedDocument: action.payload,
      };
    },
    errorFetchingGetSignedDocument(
      state,
      action: PayloadAction<AxiosError<ResponseGetSignedDocument> | string>,
    ) {
      return {
        ...state,
        isLoadingGetSignedDocument: false,
        errorGetSignedDocument:
          typeof action.payload === 'string' ? action.payload : '',
      };
    },
    clearGetSignedDocumentData(state) {
      return {
        ...state,
        isLoadingGetSignedDocument: false,
        dataGetSignedDocument: undefined,
        errorGetSignedDocument: '',
      };
    },
  },
});

export const reducerPDFViewer = slicePDFViewer.reducer;
export const {
  fetchGetSignedDocument,
  fetchedGetSignedDocument,
  errorFetchingGetSignedDocument,
  clearGetSignedDocumentData,
} = slicePDFViewer.actions;

export type EsignPDFViewer =
  | ReturnType<typeof fetchGetSignedDocument>
  | ReturnType<typeof fetchedGetSignedDocument>
  | ReturnType<typeof errorFetchingGetSignedDocument>
  | ReturnType<typeof clearGetSignedDocumentData>;
