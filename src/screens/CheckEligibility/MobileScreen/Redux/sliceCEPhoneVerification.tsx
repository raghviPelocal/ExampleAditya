import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {
  CEOtpResponse,
  CEPhoneVerifyRequest,
  initialStateCEPhoneVerification,
} from '../Constants/constants';

const initialState: initialStateCEPhoneVerification = {
  isLoading: false,
  ceOtpData: undefined,
  ceOtpError: '',
};

const sliceCEPhoneVerification = createSlice({
  name: 'sliceCEPhoneVerification',
  initialState,
  reducers: {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    fetchCEOtp(state, action: PayloadAction<CEPhoneVerifyRequest>) {
      return {
        ...state,
        isLoading: true,
      };
    },
    fetchedCEOtp(state, action: PayloadAction<CEOtpResponse>) {
      return {
        ...state,
        isLoading: false,
        ceOtpData: action.payload,
      };
    },
    errorFetchingCEOtp(state, action: PayloadAction<CEOtpResponse>) {
      return {
        ...state,
        isLoading: false,
        ceOtpError: action.payload.message,
      };
    },
    clearCEPhoneVerificationData(state) {
      return {
        ...state,
        isLoading: false,
        ceOtpData: undefined,
        ceOtpError: '',
      };
    },
  },
});

export const reducerCEPhoneVerification = sliceCEPhoneVerification.reducer;
export const {
  fetchCEOtp,
  fetchedCEOtp,
  errorFetchingCEOtp,
  clearCEPhoneVerificationData,
} = sliceCEPhoneVerification.actions;

export type CEPhoneVerificationActions =
  | ReturnType<typeof fetchCEOtp>
  | ReturnType<typeof fetchedCEOtp>
  | ReturnType<typeof errorFetchingCEOtp>
  | ReturnType<typeof clearCEPhoneVerificationData>;
