import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {
  CreateLeadRequest,
  CreateLeadResponse,
  initialStateCreateLead,
} from '../Constants/constants';

const initialState: initialStateCreateLead = {
  isLoadingCreateLead: false,
  createLeadData: undefined,
  createLeadError: '',
};

const sliceCreateLead = createSlice({
  name: 'sliceCreateLead',
  initialState,
  reducers: {
    createLead(state, action: PayloadAction<CreateLeadRequest>) {
      return {
        ...state,
        isLoadingCreateLead: true,
        createLeadError: '',
        leadPayload: action.payload,
      };
    },
    createdLead(state, action: PayloadAction<CreateLeadResponse | any>) {
      return {
        ...state,
        isLoadingCreateLead: false,
        createLeadData: action.payload,
      };
    },
    errorCreateLead(state, action: PayloadAction<CreateLeadResponse>) {
      return {
        ...state,
        isLoadingCreateLead: false,
        createLeadError: action.payload.message,
      };
    },
    clearCreateLead() {
      return initialState;
    },
  },
});

export const reducerCreateLead = sliceCreateLead.reducer;
export const {createLead, createdLead, errorCreateLead, clearCreateLead} =
  sliceCreateLead.actions;

export type CreateLeadActions =
  | ReturnType<typeof createLead>
  | ReturnType<typeof createdLead>
  | ReturnType<typeof clearCreateLead>
  | ReturnType<typeof errorCreateLead>;
