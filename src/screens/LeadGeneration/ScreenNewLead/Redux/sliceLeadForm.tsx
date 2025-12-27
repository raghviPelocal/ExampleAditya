import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { LeadFormState, SetLeadFormPayload } from '../Constants/constants';

const initialState: LeadFormState = {
  mobile: '',
  email: '',
  firstName: '',
  lastName: '',
};

const sliceLeadForm = createSlice({
  name: 'leadForm',
  initialState,
  reducers: {
    setLeadForm(state, action: PayloadAction<SetLeadFormPayload>) {
      state.mobile = action.payload.mobile;
      state.email = action.payload.email;
      state.firstName = action.payload.firstName;
      state.lastName = action.payload.lastName;
    },
    clearLeadForm(state) {
      state.mobile = '';
      state.email = '';
      state.firstName = '';
      state.lastName = '';
    }
  }
});

export const { setLeadForm, clearLeadForm } = sliceLeadForm.actions;
export const reducerLeadForm = sliceLeadForm.reducer;
