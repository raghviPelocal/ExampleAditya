import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {
  CENetMonthSalaryRequest,
  CENetMonthSalaryResponse,
  initialStateCENetMonthSalary,
} from '../Constants/constants';

const initialState: initialStateCENetMonthSalary = {
  isLoading: false,
  ceNetMonthSalaryData: undefined,
  ceNetMonthSalaryError: '',
};

const sliceCENetMonthSalary = createSlice({
  name: 'sliceCENetMonthSalary',
  initialState,
  reducers: {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    postNetMonthSalary(state, action: PayloadAction<CENetMonthSalaryRequest>) {
      return {
        ...state,
        isLoading: true,
      };
    },
    postNetMonthSalarySuccess(
      state,
      action: PayloadAction<CENetMonthSalaryResponse>,
    ) {
      return {
        ...state,
        isLoading: false,
        ceNetMonthSalaryData: action.payload,
      };
    },
    postNetMonthSalaryError(
      state,
      action: PayloadAction<CENetMonthSalaryResponse>,
    ) {
      return {
        ...state,
        isLoading: false,
        ceNetMonthSalaryError: action.payload.message,
      };
    },
    clearCENetMonthSalaryData(state) {
      return {
        ...state,
        isLoading: false,
        ceNetMonthSalaryData: undefined,
        ceNetMonthSalaryError: '',
      };
    },
  },
});

export const reducerCENetMonthSalary = sliceCENetMonthSalary.reducer;
export const {
  postNetMonthSalary,
  postNetMonthSalarySuccess,
  postNetMonthSalaryError,
  clearCENetMonthSalaryData,
} = sliceCENetMonthSalary.actions;

export type CENetMonthSalaryActions =
  | ReturnType<typeof postNetMonthSalary>
  | ReturnType<typeof postNetMonthSalarySuccess>
  | ReturnType<typeof postNetMonthSalaryError>
  | ReturnType<typeof clearCENetMonthSalaryData>;
