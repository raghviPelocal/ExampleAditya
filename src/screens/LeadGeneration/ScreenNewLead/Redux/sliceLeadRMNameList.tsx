import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {
  initialStateLeadRMName,
  LeadRMNameResponse,
  PayloadRmName,
} from '../Constants/constants';

const initialState: initialStateLeadRMName = {
  isLoadingLeadRMName: false,
  leadRMNameData: undefined,
  leadRMNameError: '',
};

const sliceRMNameLead = createSlice({
  name: 'sliceRMNameLead',
  initialState,
  reducers: {
    fetchRMName(state, _action: PayloadAction<PayloadRmName>) {
      return {
        ...state,
        isLoadingLeadRMName: true,
        leadRMNameError: '',
      };
    },
    fetchedRMName(state, action: PayloadAction<LeadRMNameResponse>) {
      return {
        ...state,
        isLoadingLeadRMName: false,
        leadRMNameData: action.payload,
      };
    },
    errorFetchRMName(state, action: PayloadAction<LeadRMNameResponse>) {
      return {
        ...state,
        isLoadingLeadRMName: false,
        leadRMNameError: action.payload.message,
      };
    },
    clearRMNameData() {
      return initialState;
    },
  },
});

export const reducerLeadRMName = sliceRMNameLead.reducer;
export const {fetchRMName, fetchedRMName, errorFetchRMName, clearRMNameData} =
  sliceRMNameLead.actions;

export type LeadRMNameActions =
  | ReturnType<typeof fetchRMName>
  | ReturnType<typeof fetchedRMName>
  | ReturnType<typeof clearRMNameData>
  | ReturnType<typeof errorFetchRMName>;
