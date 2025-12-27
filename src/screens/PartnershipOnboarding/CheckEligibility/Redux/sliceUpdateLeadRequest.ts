import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type UpdateLeadRequest = {
  lead_id: number;
  first_name: string;
  last_name?: string;
  middle_name?: string;
  email: string;
  product?: number;
  varient?: number;
  sub_varient?: number;
  pincode: number;
  status: string;
  pan_number: string;
  dob: string;
  gender: string;
  prospect_type?: string;
  is_existing_customer?: string;
  preferred_communication?: string;
  digipin?: string;
};

export type UpdateLeadResponse = {
  statusCode: number;
  message?: string;
  data?: any;
};

type State = {
  isLoading: boolean;
  data?: UpdateLeadResponse;
  error: string;
};

const initialState: State = {
  isLoading: false,
  data: undefined,
  error: '',
};

const sliceUpdateLead = createSlice({
  name: 'sliceUpdateLead',
  initialState,
  reducers: {
    fetchUpdateLead(state, _action: PayloadAction<UpdateLeadRequest>) {
      state.isLoading = true;
      state.error = '';
    },
    fetchedUpdateLead(state, action: PayloadAction<UpdateLeadResponse>) {
      state.isLoading = false;
      state.data = action.payload;
      state.error = '';
    },
    errorFetchingUpdateLead(state, action: PayloadAction<string>) {
      state.isLoading = false;
      state.error = action.payload;
    },
    clearUpdateLead(state) {
      state.isLoading = false;
      state.data = undefined;
      state.error = '';
    },
  },
});

export const reducerUpdateLead = sliceUpdateLead.reducer;
export const {
  fetchUpdateLead,
  fetchedUpdateLead,
  errorFetchingUpdateLead,
  clearUpdateLead,
} = sliceUpdateLead.actions;

export type UpdateLeadActions =
  | ReturnType<typeof fetchUpdateLead>
  | ReturnType<typeof fetchedUpdateLead>
  | ReturnType<typeof errorFetchingUpdateLead>
  | ReturnType<typeof clearUpdateLead>;