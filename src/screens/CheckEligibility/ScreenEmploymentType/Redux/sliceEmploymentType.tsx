import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {
  EmploymentTypeResponse,
  EmploymentTypeVerifyRequest,
  initialStateEmploymentType,
} from '../Constants/constants';

const initialState: initialStateEmploymentType = {
  isLoading: false,
  employmentTypeData: undefined,
  employmentTypeError: '',
};

const sliceEmploymentType = createSlice({
  name: 'sliceEmploymentType',
  initialState,
  reducers: {
    postEmploymentType(
      state,
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      action: PayloadAction<EmploymentTypeVerifyRequest>,
    ) {
      return {
        ...state,
        isLoading: true,
      };
    },
    postEmploymentTypeSuccess(
      state,
      action: PayloadAction<EmploymentTypeResponse>,
    ) {
      return {
        ...state,
        isLoading: false,
        employmentTypeData: action.payload,
      };
    },
    postEmploymentTypeError(
      state,
      action: PayloadAction<EmploymentTypeResponse>,
    ) {
      return {
        ...state,
        isLoading: false,
        employmentTypeError: action.payload.message,
      };
    },
    clearEmploymentTypeData(state) {
      return {
        ...state,
        isLoading: false,
        employmentTypeData: undefined,
        employmentTypeError: '',
      };
    },
  },
});

export const reducerEmploymentType = sliceEmploymentType.reducer;
export const {
  postEmploymentType,
  postEmploymentTypeSuccess,
  postEmploymentTypeError,
  clearEmploymentTypeData,
} = sliceEmploymentType.actions;

export type EmploymentTypeActions =
  | ReturnType<typeof postEmploymentType>
  | ReturnType<typeof postEmploymentTypeSuccess>
  | ReturnType<typeof postEmploymentTypeError>
  | ReturnType<typeof clearEmploymentTypeData>;
