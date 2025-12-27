import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {
  BankVerificationRequest,
  initialStateBankVerification,
  PostBankVerificationResponse,
} from '../Constants/constants';

const initialState: initialStateBankVerification = {
  isLoading: false,
  postBankVerificationData: undefined,
  postBankVerificationError: '',
};

const sliceBankVerification = createSlice({
  name: 'sliceBankVerification',
  initialState,
  reducers: {
    postBankVerification(
      state,
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      action: PayloadAction<BankVerificationRequest>,
    ) {
      return {
        ...state,
        isLoading: true,
      };
    },
    postBankVerificationSuccess(
      state,
      action: PayloadAction<PostBankVerificationResponse>,
    ) {
      return {
        ...state,
        isLoading: false,
        postBankVerificationData: action.payload,
      };
    },
    postBankVerificationError(
      state,
      action: PayloadAction<PostBankVerificationResponse>,
    ) {
      return {
        ...state,
        isLoading: false,
        postBankVerificationError: Array.isArray(action.payload.message)
          ? ''
          : action.payload.message,
      };
    },
  },
});

export const reducerRpBankVerification = sliceBankVerification.reducer;
export const {
  postBankVerification,
  postBankVerificationSuccess,
  postBankVerificationError,
} = sliceBankVerification.actions;

export type RpBankVerificationActions =
  | ReturnType<typeof postBankVerification>
  | ReturnType<typeof postBankVerificationSuccess>
  | ReturnType<typeof postBankVerificationError>;
