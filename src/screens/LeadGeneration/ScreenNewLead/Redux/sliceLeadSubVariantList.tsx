import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {
  initialStateLeadSubVariant,
  SubVariantRequest,
  SubVariantResponse,
} from '../Constants/constants';

const initialState: initialStateLeadSubVariant = {
  isLoadingSubVariant: false,
  subVariantData: undefined,
  subVariantError: '',
};

const sliceSubVariant = createSlice({
  name: 'sliceSubVariant',
  initialState,
  reducers: {
    fetchSubVariant(state, action: PayloadAction<SubVariantRequest>) {
      return {
        ...state,
        isLoadingSubVariant: true,
        subVariantError: '',
        productId: action.payload.productId,
        variantId: action.payload.variantId,
      };
    },
    fetchedSubVariant(state, action: PayloadAction<SubVariantResponse>) {
      return {
        ...state,
        isLoadingSubVariant: false,
        subVariantData: action.payload,
      };
    },
    errorFetchSubVariant(state, action: PayloadAction<SubVariantResponse>) {
      return {
        ...state,
        isLoadingSubVariant: false,
        subVariantError: action.payload.message,
      };
    },
    clearSubVariantData() {
      return initialState;
    },
  },
});

export const reducerSubVariant = sliceSubVariant.reducer;
export const {
  fetchSubVariant,
  fetchedSubVariant,
  errorFetchSubVariant,
  clearSubVariantData,
} = sliceSubVariant.actions;

export type SubVariantActions =
  | ReturnType<typeof fetchSubVariant>
  | ReturnType<typeof fetchedSubVariant>
  | ReturnType<typeof clearSubVariantData>
  | ReturnType<typeof errorFetchSubVariant>;
