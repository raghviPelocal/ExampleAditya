import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {
  initialStateRpPanDetails,
  PanDeDupeApiResponse,
  PanDeDupeRequest,
  PanDetailsRequest,
  PanDetailsResponse,
} from '../Constants/constants';

const initialState: initialStateRpPanDetails = {
  isLoadingRpPanDetails: false,
  panDetails: undefined,
  panDetailsError: '',

  checkingPanDuplication: false,
  panDuplicationData: undefined,
  panDuplicationError: '',
};

const sliceRpPanDetails = createSlice({
  name: 'sliceRpPanDetails',
  initialState,
  reducers: {
    fetchRpPanDetails(state, action: PayloadAction<PanDetailsRequest>) {
      return {
        ...state,
        isLoadingRpPanDetails: true,
        panDetailsPayload: action.payload,
        panDetailsError: '',
      };
    },
    fetchedRpPanDetails(state, action: PayloadAction<PanDetailsResponse>) {
      return {
        ...state,
        isLoadingRpPanDetails: false,
        panDetails: action.payload,
      };
    },
    errorFetchingRpPanDetails(
      state,
      action: PayloadAction<PanDetailsResponse>,
    ) {
      return {
        ...state,
        isLoadingRpPanDetails: false,
        panDetailsError: action.payload.message,
      };
    },
    clearRpPanDetails(state) {
      return {
        ...state,
        isLoadingRpPanDetails: false,
        panDetails: undefined,
        panDetailsError: '',
      };
    },

    fetchPanDuplication(state, _action: PayloadAction<PanDeDupeRequest>) {
      return {
        ...state,
        checkingPanDuplication: true,
        panDuplicationError: '',
      };
    },
    fetchedPanDuplication(state, action: PayloadAction<PanDeDupeApiResponse>) {
      return {
        ...state,
        checkingPanDuplication: false,
        panDuplicationData: action.payload,
      };
    },
    errorFetchingPanDuplication(
      state,
      action: PayloadAction<PanDeDupeApiResponse>,
    ) {
      return {
        ...state,
        checkingPanDuplication: false,
        panDuplicationError: action.payload.message,
      };
    },
    clearPanDuplicationData(state) {
      return {
        ...state,
        checkingPanDuplication: false,
        panDuplicationData: undefined,
        panDuplicationError: '',
      };
    },
  },
});

export const reducerRpPanDetails = sliceRpPanDetails.reducer;
export const {
  fetchedRpPanDetails,
  errorFetchingRpPanDetails,
  fetchRpPanDetails,
  clearRpPanDetails,

  fetchPanDuplication,
  fetchedPanDuplication,
  errorFetchingPanDuplication,
  clearPanDuplicationData,
} = sliceRpPanDetails.actions;

export type RpPanDetailsActions =
  | ReturnType<typeof errorFetchingRpPanDetails>
  | ReturnType<typeof fetchedRpPanDetails>
  | ReturnType<typeof clearRpPanDetails>
  | ReturnType<typeof fetchRpPanDetails>
  | ReturnType<typeof fetchPanDuplication>
  | ReturnType<typeof fetchedPanDuplication>
  | ReturnType<typeof errorFetchingPanDuplication>
  | ReturnType<typeof clearPanDuplicationData>;
