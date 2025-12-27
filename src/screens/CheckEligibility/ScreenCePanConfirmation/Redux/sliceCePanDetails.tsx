import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {
  initialStateCePanDetails,
  PanDetailsRequest,
  PanDetailsResponse,
} from '../Constants/constants';

const initialState: initialStateCePanDetails = {
  isLoadingCePanDetails: false,
  panDetails: undefined,
  panDetailsError: '',
};

const sliceCePanDetails = createSlice({
  name: 'sliceCePanDetails',
  initialState,
  reducers: {
    fetchCePanDetails(state, action: PayloadAction<PanDetailsRequest>) {
      return {
        ...state,
        isLoadingCePanDetails: true,
        panDetailsPayload: action.payload,
        panDetailsError: '',
      };
    },
    fetchedCePanDetails(state, action: PayloadAction<PanDetailsResponse>) {
      return {
        ...state,
        isLoadingCePanDetails: false,
        panDetails: action.payload,
      };
    },
    errorFetchingCePanDetails(
      state,
      action: PayloadAction<PanDetailsResponse>,
    ) {
      return {
        ...state,
        isLoadingCePanDetails: false,
        panDetailsError: action.payload.message,
      };
    },
  },
});

export const reducerCePanDetails = sliceCePanDetails.reducer;
export const {
  fetchedCePanDetails,
  errorFetchingCePanDetails,
  fetchCePanDetails,
} = sliceCePanDetails.actions;

export type CePanDetailsActions =
  | ReturnType<typeof errorFetchingCePanDetails>
  | ReturnType<typeof fetchedCePanDetails>
  | ReturnType<typeof fetchCePanDetails>;
