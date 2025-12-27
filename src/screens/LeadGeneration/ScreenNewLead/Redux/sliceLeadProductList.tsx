import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {
  initialStateLeadProduct,
  LeadProductResponse,
} from '../Constants/constants';

const initialState: initialStateLeadProduct = {
  isLoadingLeadProduct: false,
  leadProductData: undefined,
  leadProductError: '',
};

const sliceProductLead = createSlice({
  name: 'sliceProductLead',
  initialState,
  reducers: {
    fetchProduct(state) {
      return {
        ...state,
        isLoadingLeadProduct: true,
        leadProductError: '',
      };
    },
    fetchedProduct(state, action: PayloadAction<LeadProductResponse>) {
      return {
        ...state,
        isLoadingLeadProduct: false,
        leadProductData: action.payload,
      };
    },
    errorFetchProduct(state, action: PayloadAction<LeadProductResponse>) {
      return {
        ...state,
        isLoadingLeadProduct: false,
        leadProductError: action.payload.message,
      };
    },
    clearProductData() {
      return initialState;
    },
  },
});

export const reducerLeadProduct = sliceProductLead.reducer;
export const {
  fetchProduct,
  fetchedProduct,
  errorFetchProduct,
  clearProductData,
} = sliceProductLead.actions;

export type LeadProductActions =
  | ReturnType<typeof fetchProduct>
  | ReturnType<typeof fetchedProduct>
  | ReturnType<typeof clearProductData>
  | ReturnType<typeof errorFetchProduct>;
