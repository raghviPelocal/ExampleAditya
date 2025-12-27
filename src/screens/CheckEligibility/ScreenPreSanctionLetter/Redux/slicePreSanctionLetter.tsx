import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {
  initialStatePreSanctionLetter,
  PreSanctionLetterResponse,
} from '../Constants/constants';

const initialState: initialStatePreSanctionLetter = {
  isLoading: false,
  preSanctionLetterData: undefined,
  preSanctionLetterError: '',
};

const slicePreSanctionLetter = createSlice({
  name: 'slicePreSanctionLetter',
  initialState,
  reducers: {
    fetchPreSanctionLetter(state, _action: PayloadAction<number>) {
      return {
        ...state,
        isLoading: true,
      };
    },
    fetchedPreSanctionLetter(
      state,
      action: PayloadAction<PreSanctionLetterResponse>,
    ) {
      return {
        ...state,
        isLoading: false,
        preSanctionLetterData: action.payload,
      };
    },
    errorFetchingPreSanctionLetter(
      state,
      action: PayloadAction<PreSanctionLetterResponse>,
    ) {
      return {
        ...state,
        isLoading: false,
        preSanctionLetterError: action.payload.message,
      };
    },
    clearPreSanctionLetterData(state) {
      return {
        ...state,
        isLoading: false,
        preSanctionLetterData: undefined,
        preSanctionLetterError: '',
      };
    },
  },
});

export const reducerPreSanctionLetter = slicePreSanctionLetter.reducer;
export const {
  fetchPreSanctionLetter,
  fetchedPreSanctionLetter,
  errorFetchingPreSanctionLetter,
  clearPreSanctionLetterData,
} = slicePreSanctionLetter.actions;

export type PreSanctionLetterActions =
  | ReturnType<typeof fetchPreSanctionLetter>
  | ReturnType<typeof fetchedPreSanctionLetter>
  | ReturnType<typeof errorFetchingPreSanctionLetter>
  | ReturnType<typeof clearPreSanctionLetterData>;
