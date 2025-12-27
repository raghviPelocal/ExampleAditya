import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {
  initialStateLeadStatus,
  LeadStatusResponse,
} from '../Constants/constants';

const initialState: initialStateLeadStatus = {
  isLoadingLeadStatus: false,
  leadStatusData: [],
  leadStatusError: '',
};

const sliceLeadStatus = createSlice({
  name: 'sliceLeadStatus',
  initialState,
  reducers: {
    fetchStatus(state) {
      return {
        ...state,
        isLoadingLeadStatus: true,
        leadStatusError: '',
      };
    },
    fetchedStatus(state, action: PayloadAction<string[]>) {
      return {
        ...state,
        isLoadingLeadStatus: false,
        leadStatusData: action.payload,
      };
    },
    errorFetchStatus(state, action: PayloadAction<LeadStatusResponse>) {
      return {
        ...state,
        isLoadingLeadStatus: false,
        leadStatusError: action.payload.message,
      };
    },
    clearStatus() {
      return initialState;
    },
  },
});

export const reducerLeadStatus = sliceLeadStatus.reducer;

export const {fetchStatus, fetchedStatus, errorFetchStatus, clearStatus} =
  sliceLeadStatus.actions;

export type StatusActions =
  | ReturnType<typeof fetchStatus>
  | ReturnType<typeof fetchedStatus>
  | ReturnType<typeof clearStatus>
  | ReturnType<typeof errorFetchStatus>;
