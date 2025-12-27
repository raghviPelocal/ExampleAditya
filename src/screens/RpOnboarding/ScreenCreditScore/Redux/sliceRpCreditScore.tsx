import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {
  CibilScoreResponse,
  initialStateCreditScore,
} from '../Constants/constants';
import {AxiosError} from 'axios';

const initialState: initialStateCreditScore = {
  isLoadingCreditScore: false,
  creditScoreResponse: undefined,
  creditScoreError: '',
};

const sliceRpCreditScore = createSlice({
  name: 'sliceRpCreditScore',
  initialState,
  reducers: {
    fetchCreditScore(state) {
      return {
        ...state,
        isLoadingCreditScore: true,
      };
    },
    fetchedCreditScore(state, action: PayloadAction<CibilScoreResponse>) {
      return {
        ...state,
        isLoadingCreditScore: false,
        creditScoreResponse: action.payload,
      };
    },
    fetchedCreditScoreError(
      state,
      action: PayloadAction<AxiosError<CibilScoreResponse> | string>,
    ) {
      return {
        ...state,
        isLoadingCreditScore: false,
        creditScoreError:
          typeof action.payload === 'string' ? action.payload : '',
        // action.payload.message,
      };
    },

    clearCreditScoreData(state) {
      return {
        ...state,
        isLoadingCreditScore: false,
        creditScoreResponse: undefined,
        creditScoreError: '',
      };
    },
  },
});

export const reducerRpCreditScore = sliceRpCreditScore.reducer;
export const {
  clearCreditScoreData,
  fetchedCreditScoreError,
  fetchedCreditScore,
  fetchCreditScore,
} = sliceRpCreditScore.actions;

export type CreditScoreActions =
  | ReturnType<typeof clearCreditScoreData>
  | ReturnType<typeof fetchedCreditScoreError>
  | ReturnType<typeof fetchedCreditScore>
  | ReturnType<typeof fetchCreditScore>;
