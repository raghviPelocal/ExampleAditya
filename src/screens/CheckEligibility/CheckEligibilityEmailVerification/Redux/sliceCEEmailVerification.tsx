import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {AxiosError} from 'axios';
import {
  CEEmailRequest,
  CEEmailResponse,
  initialStateCEEmailVerification,
} from '../Constants/constants';

const initialState: initialStateCEEmailVerification = {
  isLoadingCEEmail: false,
  otpDataCEEmail: undefined,
  otpErrorCEEmail: '',
};

const sliceCEEmailVerification = createSlice({
  name: 'sliceCEEmailVerification',
  initialState,
  reducers: {
    fetchCEEmailOtp(state, action: PayloadAction<CEEmailRequest>) {
      return {
        ...state,
        isLoadingCEEmail: true,
        ceEmailPayload: action.payload,
        otpErrorCEEmail: '',
      };
    },
    fetchedCEEmailOtp(state, action: PayloadAction<CEEmailResponse>) {
      return {
        ...state,
        isLoadingCEEmail: false,
        otpDataCEEmail: action.payload,
      };
    },
    errorFetchingCEEmailOtp(
      state,
      action: PayloadAction<AxiosError<CEEmailResponse> | string>,
    ) {
      return {
        ...state,
        isLoadingCEEmail: false,
        otpErrorCEEmail:
          typeof action.payload === 'string' ? action.payload : '',
      };
    },
    clearCEEmailVerifyData(state) {
      return {
        ...state,
        isLoadingCEEmail: false,
        otpDataCEEmail: undefined,
        otpErrorCEEmail: '',
      };
    },
  },
});

export const reducerCEEmailVerification = sliceCEEmailVerification.reducer;
export const {
  fetchCEEmailOtp,
  fetchedCEEmailOtp,
  errorFetchingCEEmailOtp,
  clearCEEmailVerifyData,
} = sliceCEEmailVerification.actions;

export type CEEmailVerificationActions =
  | ReturnType<typeof fetchCEEmailOtp>
  | ReturnType<typeof fetchedCEEmailOtp>
  | ReturnType<typeof errorFetchingCEEmailOtp>
  | ReturnType<typeof clearCEEmailVerifyData>;
