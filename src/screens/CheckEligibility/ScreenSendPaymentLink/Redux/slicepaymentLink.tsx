import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {
  initialStatePayment,
  PaymentLinkResponse,
  PaymentSendLinkResponse,
  PaymentStatusResponse,
  SendLinkRequest,
} from '../Constants/constants';

const initialState: initialStatePayment = {
  isLoadingPaymentLink: false,
  paymentLinkData: undefined,
  paymentLinkError: '',
  isLoadingPaymentStatus: false,
  paymentStatusData: undefined,
  paymentStatusError: '',
  isLoadingPaymentSendLink: false,
  paymentSendLinkData: undefined,
  paymentSendLinkError: '',
};

const slicePaymentGateway = createSlice({
  name: 'slicePaymentGateway',
  initialState,
  reducers: {
    fetchPaymentLink(state, _action: PayloadAction<number>) {
      return {
        ...state,
        isLoadingPaymentLink: true,
      };
    },
    fetchedPaymentLink(state, action: PayloadAction<PaymentLinkResponse>) {
      return {
        ...state,
        isLoadingPaymentLink: false,
        paymentLinkData: action.payload,
      };
    },
    errorFetchingPaymentLink(
      state,
      action: PayloadAction<PaymentLinkResponse>,
    ) {
      return {
        ...state,
        isLoadingPaymentLink: false,
        paymentLinkError: action.payload.message,
      };
    },
    clearPaymentLinkData(state) {
      return {
        ...state,
        isLoadingPaymentLink: false,
        paymentLinkData: undefined,
        paymentLinkError: '',
      };
    },
    fetchPaymentStatus(state, _action: PayloadAction<string>) {
      return {
        ...state,
        isLoadingPaymentStatus: true,
        paymentStatusError: '',
      };
    },
    fetchedPaymentStatus(state, action: PayloadAction<PaymentStatusResponse>) {
      return {
        ...state,
        isLoadingPaymentStatus: false,
        paymentStatusData: action.payload,
      };
    },
    errorFetchingPaymentStatus(
      state,
      action: PayloadAction<PaymentStatusResponse>,
    ) {
      return {
        ...state,
        isLoadingPaymentStatus: false,
        paymentStatusError: action.payload.message,
      };
    },
    clearPaymentStatusData(state) {
      return {
        ...state,
        isLoadingPaymentStatus: false,
        paymentStatusData: undefined,
        paymentStatusError: '',
      };
    },

    sendPaymentLink(state, _action: PayloadAction<SendLinkRequest>) {
      return {
        ...state,
        isLoadingPaymentSendLink: true,
        paymentSendLinkError: '',
      };
    },
    sendedPaymentLink(state, action: PayloadAction<PaymentSendLinkResponse>) {
      return {
        ...state,
        isLoadingPaymentSendLink: false,
        paymentSendLinkData: action.payload,
      };
    },
    errorSendingPaymentLink(
      state,
      action: PayloadAction<PaymentSendLinkResponse>,
    ) {
      return {
        ...state,
        isLoadingPaymentSendLink: false,
        paymentSendLinkError: action.payload.message,
      };
    },
    clearPaymentSendLink(state) {
      return {
        ...state,
        isLoadingPaymentSendLink: false,
        paymentSendLinkData: undefined,
        paymentSendLinkError: '',
      };
    },
  },
});

export const reducerPaymentGateway = slicePaymentGateway.reducer;
export const {
  fetchPaymentLink,
  fetchedPaymentLink,
  errorFetchingPaymentLink,
  clearPaymentLinkData,

  sendPaymentLink,
  sendedPaymentLink,
  errorSendingPaymentLink,
  clearPaymentSendLink,

  fetchPaymentStatus,
  fetchedPaymentStatus,
  errorFetchingPaymentStatus,
  clearPaymentStatusData,
} = slicePaymentGateway.actions;

export type PaymentGatewayActions =
  | ReturnType<typeof fetchPaymentLink>
  | ReturnType<typeof fetchedPaymentLink>
  | ReturnType<typeof errorFetchingPaymentLink>
  | ReturnType<typeof clearPaymentLinkData>
  | ReturnType<typeof sendPaymentLink>
  | ReturnType<typeof sendedPaymentLink>
  | ReturnType<typeof errorSendingPaymentLink>
  | ReturnType<typeof clearPaymentSendLink>
  | ReturnType<typeof fetchPaymentStatus>
  | ReturnType<typeof fetchedPaymentStatus>
  | ReturnType<typeof errorFetchingPaymentStatus>
  | ReturnType<typeof clearPaymentStatusData>;
