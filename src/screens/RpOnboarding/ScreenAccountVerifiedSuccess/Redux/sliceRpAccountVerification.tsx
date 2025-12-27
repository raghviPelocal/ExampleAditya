import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {
  AccountVerificationRequest,
  AccountVerificationRequestFinal,
  AccountVerificationResponse,
  AccountVerificationResponseFinal,
  initialStateAccountVerification,
} from '../Constants/constant';

const initialState: initialStateAccountVerification = {
  isLoading: false,
  accountVerificationData: undefined,
  accountVerificationError: '',
  isLoadingFinal: false,
  accountVerificationDataFinal: undefined,
  accountVerificationErrorFinal: '',
};

const sliceRpAccountVerification = createSlice({
  name: 'sliceRpAccountVerification',
  initialState,
  reducers: {
    postAccountVerification(
      state,
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      action: PayloadAction<AccountVerificationRequest>,
    ) {
      return {
        ...state,
        isLoading: true,
      };
    },
    postAccountVerificationSuccess(
      state,
      action: PayloadAction<AccountVerificationResponse>,
    ) {
      return {
        ...state,
        isLoading: false,
        accountVerificationData: action.payload,
      };
    },
    postAccountVerificationError(
      state,
      action: PayloadAction<AccountVerificationResponse>,
    ) {
      return {
        ...state,
        isLoading: false,
        accountVerificationError: action.payload.message,
      };
    },
    postAccountVerificationFinal(
      state,
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      action: PayloadAction<AccountVerificationRequestFinal>,
    ) {
      return {
        ...state,
        isLoadingFinal: true,
      };
    },
    postAccountVerificationFinalSuccess(
      state,
      action: PayloadAction<AccountVerificationResponseFinal>,
    ) {
      return {
        ...state,
        isLoadingFinal: false,
        accountVerificationDataFinal: action.payload,
      };
    },
    postAccountVerificationFinalError(
      state,
      action: PayloadAction<AccountVerificationResponseFinal>,
    ) {
      return {
        ...state,
        isLoadingFinal: false,
        accountVerificationErrorFinal: action.payload.message,
      };
    },
    clearAccountVerificationData(state) {
      return {
        ...state,
        isLoading: false,
        accountVerificationData: undefined,
        accountVerificationError: '',
      };
    },
    clearAccountVerificationDataFinal(state) {
      return {
        ...state,
        isLoadingFinal: false,
        accountVerificationDataFinal: undefined,
        accountVerificationErrorFinal: '',
      };
    },
  },
});

export const reducerAccountVerification = sliceRpAccountVerification.reducer;
export const {
  postAccountVerification,
  postAccountVerificationSuccess,
  postAccountVerificationError,
  postAccountVerificationFinal,
  postAccountVerificationFinalSuccess,
  postAccountVerificationFinalError,
  clearAccountVerificationData,
  clearAccountVerificationDataFinal,
} = sliceRpAccountVerification.actions;

export type RpAccountVerificationActions =
  | ReturnType<typeof postAccountVerification>
  | ReturnType<typeof postAccountVerificationSuccess>
  | ReturnType<typeof postAccountVerificationError>
  | ReturnType<typeof clearAccountVerificationData>
  | ReturnType<typeof postAccountVerificationFinal>
  | ReturnType<typeof postAccountVerificationFinalSuccess>
  | ReturnType<typeof postAccountVerificationFinalError>
  | ReturnType<typeof clearAccountVerificationDataFinal>;
