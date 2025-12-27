import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {
  initialStateRpAadharConfirmation,
  rpInfoResponse,
} from '../Constants/constants';
const initialState: initialStateRpAadharConfirmation = {
  isLoadingSendAadharConfirmation: false,
  responseSendAadharConfirmation: undefined,
  errorSendAadharConfirmation: '',
};

const sliceRpAadharConfirmation = createSlice({
  name: 'sliceRpAadharConfirmation',
  initialState,
  reducers: {
    sendAadharConfirmation(state) {
      return {
        ...state,
        isLoadingSendAadharConfirmation: true,
        errorSendAadharConfirmation: '',
      };
    },
    sentAadharConfirmation(state, action: PayloadAction<rpInfoResponse>) {
      return {
        ...state,
        isLoadingSendAadharConfirmation: false,
        responseSendAadharConfirmation: action.payload,
      };
    },
    errorSendAadharConfirmation(state, action: PayloadAction<rpInfoResponse>) {
      return {
        ...state,
        isLoadingSendAadharConfirmation: false,
        errorSendAadharConfirmation: action.payload.message,
      };
    },
    clearRpAadharConfirmation(state) {
      return {
        ...state,
        isLoadingSendAadharConfirmation: false,
        responseSendAadharConfirmation: undefined,
        errorSendAadharConfirmation: '',
      };
    },
  },
});

export const reducerRpAadharConfirmation = sliceRpAadharConfirmation.reducer;
export const {
  sendAadharConfirmation,
  sentAadharConfirmation,
  errorSendAadharConfirmation,
  clearRpAadharConfirmation,
} = sliceRpAadharConfirmation.actions;

export type RpAadharConfirmationActions =
  | ReturnType<typeof sendAadharConfirmation>
  | ReturnType<typeof sentAadharConfirmation>
  | ReturnType<typeof errorSendAadharConfirmation>
  | ReturnType<typeof clearRpAadharConfirmation>;
