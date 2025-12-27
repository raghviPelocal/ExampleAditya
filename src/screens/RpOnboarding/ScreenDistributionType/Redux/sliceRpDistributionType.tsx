import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {
  DistributionTypeRequest,
  initialStateDistributionType,
  PostDistributionTypeResponse,
} from '../Constants/constants';

const initialState: initialStateDistributionType = {
  isLoading: false,
  postDistributionTypeData: undefined,
  postDistributionTypeError: '',
};

const sliceRpDistributionType = createSlice({
  name: 'sliceRpDistributionType',
  initialState,
  reducers: {
    postDistributionType(
      state,
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      action: PayloadAction<DistributionTypeRequest>,
    ) {
      return {
        ...state,
        isLoading: true,
      };
    },
    postDistributionTypeSuccess(
      state,
      action: PayloadAction<PostDistributionTypeResponse>,
    ) {
      return {
        ...state,
        isLoading: false,
        postDistributionTypeData: action.payload,
      };
    },
    postDistributionTypeError(
      state,
      action: PayloadAction<PostDistributionTypeResponse>,
    ) {
      return {
        ...state,
        isLoading: false,
        postDistributionTypeError: Array.isArray(action.payload.message)
          ? ''
          : action.payload.message,
      };
    },
  },
});

export const reducerRpDistributionType = sliceRpDistributionType.reducer;
export const {
  postDistributionType,
  postDistributionTypeSuccess,
  postDistributionTypeError,
} = sliceRpDistributionType.actions;

export type RpDistributionTypeActions =
  | ReturnType<typeof postDistributionType>
  | ReturnType<typeof postDistributionTypeSuccess>
  | ReturnType<typeof postDistributionTypeError>;
