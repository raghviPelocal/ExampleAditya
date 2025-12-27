import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {
  initialStateUploadSelfie,
  UploadSelfieRequest,
  UploadSelfieResponse,
} from '../Constants/constants';

const initialState: initialStateUploadSelfie = {
  isLoadingUploadSelfie: false,
  dataUploadSelfie: undefined,
  errorUploadSelfie: '',
};

const sliceUploadSelfie = createSlice({
  name: 'sliceUploadSelfie',
  initialState,
  reducers: {
    uploadSelfie(state, action: PayloadAction<UploadSelfieRequest>) {
      return {
        ...state,
        isLoadingUploadSelfie: true,
        selfiePayload: action.payload,
      };
    },
    uploadingSelfie(state, action: PayloadAction<UploadSelfieResponse>) {
      return {
        ...state,
        isLoadingUploadSelfie: false,
        dataUploadSelfie: action.payload,
      };
    },
    errorUploadingSelfie(state, action: PayloadAction<UploadSelfieResponse>) {
      return {
        ...state,
        isLoadingUploadSelfie: false,
        errorUploadSelfie: action.payload.message,
      };
    },
    clearRpUploadSelfie(state) {
      return {
        ...state,
        isLoadingUploadSelfie: false,
        dataUploadSelfie: undefined,
        errorUploadSelfie: '',
      };
    },
  },
});

export const reducerUploadSelfie = sliceUploadSelfie.reducer;
export const {
  uploadSelfie,
  uploadingSelfie,
  errorUploadingSelfie,
  clearRpUploadSelfie,
} = sliceUploadSelfie.actions;

export type UploadSelfieActions =
  | ReturnType<typeof uploadSelfie>
  | ReturnType<typeof uploadingSelfie>
  | ReturnType<typeof clearRpUploadSelfie>
  | ReturnType<typeof errorUploadingSelfie>;
