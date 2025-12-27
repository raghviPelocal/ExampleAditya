import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {
  initialStateRpEmailVerification,
  RpEmailRequest,
  RpEmailResponse,
} from '../Constants/constants';
import {AxiosError} from 'axios';

const initialState: initialStateRpEmailVerification = {
  isLoadingRpEmail: false,
  otpDataRpEmail: undefined,
  otpErrorRpEmail: '',
};

const sliceRpEmailVerification = createSlice({
  name: 'sliceRpEmailVerification',
  initialState,
  reducers: {
    fetchRpEmailOtp(state, action: PayloadAction<RpEmailRequest>) {
      return {
        ...state,
        isLoadingRpEmail: true,
        rpEmailPayload: action.payload,
        otpErrorRpEmail: '',
      };
    },
    fetchedRpEmailOtp(state, action: PayloadAction<RpEmailResponse>) {
      return {
        ...state,
        isLoadingRpEmail: false,
        otpDataRpEmail: action.payload,
      };
    },
    errorFetchingRpEmailOtp(
      state,
      action: PayloadAction<AxiosError<RpEmailResponse> | string>,
    ) {
      return {
        ...state,
        isLoadingRpEmail: false,
        otpErrorRpEmail:
          typeof action.payload === 'string' ? action.payload : '',
      };
    },
    clearRpEmailVerifyData(state) {
      return {
        ...state,
        isLoadingRpEmail: false,
        otpDataRpEmail: undefined,
        otpErrorRpEmail: '',
      };
    },
  },
});

export const reducerRpEmailVerification = sliceRpEmailVerification.reducer;
export const {
  fetchRpEmailOtp,
  fetchedRpEmailOtp,
  errorFetchingRpEmailOtp,
  clearRpEmailVerifyData,
} = sliceRpEmailVerification.actions;

export type RpEmailVerificationActions =
  | ReturnType<typeof fetchRpEmailOtp>
  | ReturnType<typeof fetchedRpEmailOtp>
  | ReturnType<typeof errorFetchingRpEmailOtp>
  | ReturnType<typeof clearRpEmailVerifyData>;
