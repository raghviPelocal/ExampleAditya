import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {
  CECibilRequest,
  CECibilResponse,
  initialStateCECibilScore,
  ItrRequest,
  ItrResponse,
} from '../Constants/constants';

const initialState: initialStateCECibilScore = {
  isLoadingCibilData: false,
  ceCibilData: undefined,
  ceCibilError: '',
  isLoadingItrDetails: false,
  itrDetailsData: undefined,
  itrDetailsError: '',
};

const sliceCECibilScore = createSlice({
  name: 'sliceCECibilScore',
  initialState,
  reducers: {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    fetchCECibilScore(state, action: PayloadAction<CECibilRequest>) {
      return {
        ...state,
        isLoadingCibilData: true,
      };
    },
    fetchedCECibilScore(state, action: PayloadAction<CECibilResponse>) {
      return {
        ...state,
        isLoadingCibilData: false,
        ceCibilData: action.payload,
      };
    },
    errorFetchingCECibilScore(state, action: PayloadAction<CECibilResponse>) {
      return {
        ...state,
        isLoadingCibilData: false,
        ceCibilError: action.payload.message,
      };
    },
    clearCECibilScoreData(state) {
      return {
        ...state,
        isLoadingCibilData: false,
        ceCibilData: undefined,
        ceCibilError: '',
      };
    },
    //ITR Detail
    fetchItrDetails(state, _action: PayloadAction<ItrRequest>) {
      return {
        ...state,
        isLoadingItrDetails: true,
      };
    },
    fetchedItrDetails(state, action: PayloadAction<ItrResponse>) {
      return {
        ...state,
        isLoadingItrDetails: false,
        itrDetailsData: action.payload,
      };
    },
    errorFetchingItrDetails(state, action: PayloadAction<ItrResponse>) {
      return {
        ...state,
        isLoadingItrDetails: false,
        itrDetailsError: action.payload.message,
      };
    },
    clearItrDetailsData(state) {
      return {
        ...state,
        isLoadingItrDetails: false,
        itrDetailsData: undefined,
        itrDetailsError: '',
      };
    },
  },
});

export const reducerCECibilScore = sliceCECibilScore.reducer;
export const {
  fetchCECibilScore,
  fetchedCECibilScore,
  errorFetchingCECibilScore,
  clearCECibilScoreData,
  fetchItrDetails,
  fetchedItrDetails,
  errorFetchingItrDetails,
  clearItrDetailsData,
} = sliceCECibilScore.actions;

export type CECibilScoreActions =
  | ReturnType<typeof fetchCECibilScore>
  | ReturnType<typeof fetchedCECibilScore>
  | ReturnType<typeof errorFetchingCECibilScore>
  | ReturnType<typeof clearCECibilScoreData>
  | ReturnType<typeof fetchItrDetails>
  | ReturnType<typeof fetchedItrDetails>
  | ReturnType<typeof errorFetchingItrDetails>
  | ReturnType<typeof clearItrDetailsData>;
