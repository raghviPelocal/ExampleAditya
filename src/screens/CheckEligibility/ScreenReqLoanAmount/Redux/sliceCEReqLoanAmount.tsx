import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {
  CEReqLoanAmountRequest,
  CEReqLoanAmountResponse,
  initialStateCEReqLoanAmount,
} from '../Constants/constants';

const initialState: initialStateCEReqLoanAmount = {
  isLoading: false,
  ceReqLoanAmountData: undefined,
  ceReqLoanAmountError: '',
};

const sliceCEReqLoanAmount = createSlice({
  name: 'sliceCEReqLoanAmount',
  initialState,
  reducers: {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    postReqLoanAmount(state, action: PayloadAction<CEReqLoanAmountRequest>) {
      return {
        ...state,
        isLoading: true,
      };
    },
    postReqLoanAmountSuccess(
      state,
      action: PayloadAction<CEReqLoanAmountResponse>,
    ) {
      return {
        ...state,
        isLoading: false,
        ceReqLoanAmountData: action.payload,
      };
    },
    postReqLoanAmountError(
      state,
      action: PayloadAction<CEReqLoanAmountResponse>,
    ) {
      return {
        ...state,
        isLoading: false,
        ceReqLoanAmountError: action.payload.message,
      };
    },
    clearCEReqLoanAmountData(state) {
      return {
        ...state,
        isLoading: false,
        ceReqLoanAmountData: undefined,
        ceReqLoanAmountError: '',
      };
    },
  },
});

export const reducerCEReqLoanAmount = sliceCEReqLoanAmount.reducer;
export const {
  postReqLoanAmount,
  postReqLoanAmountSuccess,
  postReqLoanAmountError,
  clearCEReqLoanAmountData,
} = sliceCEReqLoanAmount.actions;

export type CEReqLoanAmountActions =
  | ReturnType<typeof postReqLoanAmount>
  | ReturnType<typeof postReqLoanAmountSuccess>
  | ReturnType<typeof postReqLoanAmountError>
  | ReturnType<typeof clearCEReqLoanAmountData>;
