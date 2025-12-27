import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {
  initialStateRpAadharDetails,
  SendAadharOtpRequest,
  VerifyAadharOtpResponse,
  SendAadharOtpResponse,
  VerifyAadharOtpRequest,
  InitiateAadharResponse,
  KycStatusResponse,
} from '../Constants/constants';

const initialState: initialStateRpAadharDetails = {
  isLoadingSendAadharOtp: false,
  responseSendAadharOtp: undefined,
  errorSendAadharOtp: '',
  isLoadingVerifyOtp: false,
  responseVerifyAadharOtp: undefined,
  errorVerifyAadharOtp: '',
  errorAadharInitiate: '',
  isLoadingInitiateAadhar: false,
  responseInitiateAadhar: undefined,
  errorKycStatus: '',
  isKycStatusLoading: false,
  responseKycStatus: undefined,
};

const sliceRpAadharDetails = createSlice({
  name: 'sliceRpAadharDetails',
  initialState,
  reducers: {
    sendAadharOtp(state, action: PayloadAction<SendAadharOtpRequest>) {
      return {
        ...state,
        isLoadingSendAadharOtp: true,
        aadharDetailsPayload: action.payload,
        errorSendAadharOtp: '',
      };
    },
    sentAadharOtp(state, action: PayloadAction<SendAadharOtpResponse>) {
      return {
        ...state,
        isLoadingSendAadharOtp: false,
        responseSendAadharOtp: action.payload,
      };
    },
    errorSendAadharOtpDetails(
      state,
      action: PayloadAction<SendAadharOtpResponse>,
    ) {
      return {
        ...state,
        isLoadingSendAadharOtp: false,
        errorSendAadharOtp: action.payload.message,
      };
    },

    verifyAadharOtp(state, action: PayloadAction<VerifyAadharOtpRequest>) {
      return {
        ...state,
        isLoadingVerifyOtp: true,
        verifyAadharDetailsPayload: action.payload,
        errorVerifyAadharOtp: '',
      };
    },
    setVerifyAadharOtp(state, action: PayloadAction<VerifyAadharOtpResponse>) {
      return {
        ...state,
        isLoadingVerifyOtp: false,
        responseVerifyAadharOtp: action.payload,
      };
    },
    errorVerifyAadharDetails(
      state,
      action: PayloadAction<VerifyAadharOtpResponse>,
    ) {
      return {
        ...state,
        isLoadingVerifyOtp: false,
        errorVerifyAadharOtp: action.payload.message,
      };
    },
    sendAadharInitiate(state) {
      return {
        ...state,
        isLoadingInitiateAadhar: true,
        errorAadharInitiate: '',
      };
    },
    sentAadharInitiate(state, action: PayloadAction<InitiateAadharResponse>) {
      return {
        ...state,
        isLoadingInitiateAadhar: false,
        responseInitiateAadhar: action.payload,
      };
    },
    errorSendAadharInitiate(
      state,
      action: PayloadAction<InitiateAadharResponse>,
    ) {
      return {
        ...state,
        isLoadingInitiateAadhar: false,
        errorAadharInitiate: action.payload.message,
      };
    },

    sendKycStatus(state) {
      return {
        ...state,
        isKycStatusLoading: true,
        errorKycStatus: '',
      };
    },
    sentKycStatus(state, action: PayloadAction<KycStatusResponse | undefined>) {
      return {
        ...state,
        isKycStatusLoading: false,
        responseKycStatus: action.payload,
      };
    },
    errorSendKycStatus(state, action: PayloadAction<KycStatusResponse>) {
      return {
        ...state,
        isKycStatusLoading: false,
        errorKycStatus: action.payload.message,
      };
    },
    // clearRpAadharOtpData(state) {
    //   return {
    //     ...state,
    //     isLoadingSendAadharOtp: false,
    //     responseSendAadharOtp: undefined,
    //     errorSendAadharOtp: '',
    //     isLoadingVerifyOtp: false,
    //     responseVerifyAadharOtp: undefined,
    //     errorVerifyAadharOtp: '',
    //     errorKycStatus: '',
    //     isKycStatusLoading: false,
    //     responseKycStatus: undefined,
    //   };
    // },
    clearRpAadharOtpData(state) {
      // ✅ Instead of resetting the entire state, only clear the OTP verification data
      state.responseVerifyAadharOtp = undefined; 
      state.responseKycStatus = undefined; 
      state.isLoadingVerifyOtp = false;
      state.errorVerifyAadharOtp = '';
      state.errorKycStatus= '';
    },
    clearInitiateAadhar(state) {
      state.responseInitiateAadhar = undefined;
      state.isLoadingInitiateAadhar = false;
      state.errorAadharInitiate = '';
      state.errorKycStatus= '';
    }
    
  },
});

export const reducerRpAdhaarDetails = sliceRpAadharDetails.reducer;
export const {
  sendAadharOtp,
  sentAadharOtp,
  errorSendAadharOtpDetails,
  verifyAadharOtp,
  setVerifyAadharOtp,
  errorVerifyAadharDetails,
  clearRpAadharOtpData,
  clearInitiateAadhar,
  errorSendAadharInitiate,
  sentAadharInitiate,
  sendAadharInitiate,
  errorSendKycStatus,
  sentKycStatus,
  sendKycStatus,
} = sliceRpAadharDetails.actions;

export type RpAdhaarDetailsActions =
  | ReturnType<typeof errorSendAadharInitiate>
  | ReturnType<typeof sentAadharInitiate>
  | ReturnType<typeof sendAadharInitiate>
  | ReturnType<typeof errorVerifyAadharDetails>
  | ReturnType<typeof setVerifyAadharOtp>
  | ReturnType<typeof verifyAadharOtp>
  | ReturnType<typeof errorSendAadharOtpDetails>
  | ReturnType<typeof sentAadharOtp>
  | ReturnType<typeof clearRpAadharOtpData>
  | ReturnType<typeof sendKycStatus>
  | ReturnType<typeof sentKycStatus>
  | ReturnType<typeof errorSendKycStatus>
  | ReturnType<typeof sendAadharOtp>;
