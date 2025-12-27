import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {
  FetchAddressRequest,
  FetchAddressResponse,
  initialStateCEPinCode,
  PostAddressRequest,
  PostAddressResponse,
} from '../Constants/constants';

const initialState: initialStateCEPinCode = {
  isLoading: false,
  ceAddressList: undefined,
  ceAddressListError: '',
  isLoadingSaveAddress: false,
  postAddressData: undefined,
  postAddressError: '',
};

const sliceCEPinCode = createSlice({
  name: 'sliceCEPinCode',
  initialState,
  reducers: {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    fetchAddress(state, action: PayloadAction<FetchAddressRequest>) {
      return {
        ...state,
        isLoading: true,
      };
    },
    fetchedAddress(state, action: PayloadAction<FetchAddressResponse>) {
      return {
        ...state,
        isLoading: false,
        ceAddressList: action.payload,
      };
    },
    errorFetchingAddress(state, action: PayloadAction<FetchAddressResponse>) {
      return {
        ...state,
        isLoading: false,
        ceAddressListError: action.payload.message,
      };
    },
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    postAddress(state, action: PayloadAction<PostAddressRequest>) {
      return {
        ...state,
        isLoadingSaveAddress: true,
      };
    },
    postAddressSuccess(state, action: PayloadAction<PostAddressResponse>) {
      return {
        ...state,
        isLoadingSaveAddress: false,
        postAddressData: action.payload,
      };
    },
    postAddressError(state, action: PayloadAction<PostAddressResponse>) {
      return {
        ...state,
        isLoadingSaveAddress: false,
        postAddressError: action.payload.message,
      };
    },
    clearAddressList(state) {
      return {
        ...state,
        isLoading: false,
        ceAddressList: undefined,
        ceAddressListError: '',
      };
    },
    clearPostAddressData(state) {
      return {
        ...state,
        isLoadingSaveAddress: false,
        postAddressData: undefined,
        postAddressError: '',
      };
    },
  },
});

export const reducerCEPinCode = sliceCEPinCode.reducer;
export const {
  fetchAddress,
  fetchedAddress,
  errorFetchingAddress,
  clearAddressList,
  postAddress,
  postAddressSuccess,
  postAddressError,
  clearPostAddressData,
} = sliceCEPinCode.actions;

export type CEPinCodeActions =
  | ReturnType<typeof fetchAddress>
  | ReturnType<typeof fetchedAddress>
  | ReturnType<typeof errorFetchingAddress>
  | ReturnType<typeof clearAddressList>
  | ReturnType<typeof postAddress>
  | ReturnType<typeof postAddressSuccess>
  | ReturnType<typeof postAddressError>
  | ReturnType<typeof clearPostAddressData>;
