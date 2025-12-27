import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {
  CEMonthlyObligationRequest,
  CEMonthlyObligationResponse,
  initialStateCEMonthlyObligation,
} from '../Constants/constants';

const initialState: initialStateCEMonthlyObligation = {
  isLoading: false,
  ceMonthlyObligationData: undefined,
  ceMonthlyObligationError: '',
};

const sliceCEMonthlyObligation = createSlice({
  name: 'sliceCEMonthlyObligation',
  initialState,
  reducers: {
    postMonthlyObligation(
      state,
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      action: PayloadAction<CEMonthlyObligationRequest>,
    ) {
      return {
        ...state,
        isLoading: true,
      };
    },
    postMonthlyObligationSuccess(
      state,
      action: PayloadAction<CEMonthlyObligationResponse>,
    ) {
      return {
        ...state,
        isLoading: false,
        ceMonthlyObligationData: action.payload,
      };
    },
    postMonthlyObligationError(
      state,
      action: PayloadAction<CEMonthlyObligationResponse>,
    ) {
      return {
        ...state,
        isLoading: false,
        ceMonthlyObligationError: action.payload.message,
      };
    },
    clearCEMonthlyObligationData(state) {
      return {
        ...state,
        isLoading: false,
        ceMonthlyObligationData: undefined,
        ceMonthlyObligationError: '',
      };
    },
  },
});

export const reducerCEMonthlyObligation = sliceCEMonthlyObligation.reducer;
export const {
  postMonthlyObligation,
  postMonthlyObligationSuccess,
  postMonthlyObligationError,
  clearCEMonthlyObligationData,
} = sliceCEMonthlyObligation.actions;

export type CEMonthlyObligationActions =
  | ReturnType<typeof postMonthlyObligation>
  | ReturnType<typeof postMonthlyObligationSuccess>
  | ReturnType<typeof postMonthlyObligationError>
  | ReturnType<typeof clearCEMonthlyObligationData>;
