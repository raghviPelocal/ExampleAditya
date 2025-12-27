import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {initialStateLeadVariant, VariantResponse} from '../Constants/constants';

const initialState: initialStateLeadVariant = {
  isLoadingVariant: false,
  variantData: undefined,
  variantError: '',
};

const sliceVariant = createSlice({
  name: 'sliceVariant',
  initialState,
  reducers: {
    fetchVariant(state, action: PayloadAction<number>) {
      return {
        ...state,
        isLoadingVariant: true,
        variantError: '',
        productId: action.payload,
      };
    },
    fetchedVariant(state, action: PayloadAction<VariantResponse>) {
      return {
        ...state,
        isLoadingVariant: false,
        variantData: action.payload,
      };
    },
    errorFetchVariant(state, action: PayloadAction<VariantResponse>) {
      return {
        ...state,
        isLoadingVariant: false,
        variantError: action.payload.message,
      };
    },
    clearVariantData() {
      return initialState;
    },
  },
});

export const reducerVariant = sliceVariant.reducer;
export const {
  fetchVariant,
  fetchedVariant,
  errorFetchVariant,
  clearVariantData,
} = sliceVariant.actions;

export type LeadVariantActions =
  | ReturnType<typeof fetchVariant>
  | ReturnType<typeof fetchedVariant>
  | ReturnType<typeof clearVariantData>
  | ReturnType<typeof errorFetchVariant>;
