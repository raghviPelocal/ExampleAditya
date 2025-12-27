import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {
  initialStateLeadDetails,
  LeadDetailsRequest,
  LeadDetailsResponse,
} from '../Constants/constants';

const initialState: initialStateLeadDetails = {
  isLoadingLeadDetails: false,
  leadDetailsData: undefined,
  leadDetailsError: '',
};

const sliceLeadDetails = createSlice({
  name: 'sliceLeadDetails',
  initialState,
  reducers: {
    fetchLeadDetails(state, _action: PayloadAction<LeadDetailsRequest>) {
      return {
        ...state,
        isLoadingLeadDetails: true,
        leadDetailsError: '',
      };
    },
    fetchedLeadDetails(state, action: PayloadAction<LeadDetailsResponse>) {
      return {
        ...state,
        isLoadingLeadDetails: false,
        leadDetailsData: action.payload,
      };
    },
    errorFetchLeadDetails(state, action: PayloadAction<LeadDetailsResponse>) {
      return {
        ...state,
        isLoadingLeadDetails: false,
        leadDetailsError: action.payload.message,
      };
    },
    clearLeadDetails() {
      return initialState;
    },
  },
});

export const reducerLeadDetails = sliceLeadDetails.reducer;
export const {
  fetchLeadDetails,
  fetchedLeadDetails,
  errorFetchLeadDetails,
  clearLeadDetails,
} = sliceLeadDetails.actions;

export type LeadDetailsActions =
  | ReturnType<typeof fetchLeadDetails>
  | ReturnType<typeof fetchedLeadDetails>
  | ReturnType<typeof clearLeadDetails>
  | ReturnType<typeof errorFetchLeadDetails>;
