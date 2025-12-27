// features/CustomerList/Redux/sliceCustomerList.tsx

import { createSlice } from '@reduxjs/toolkit';
import { Customer, DUMMY_CUSTOMERS } from '../Constants/constants';

export interface CustomerListState {
  customers: Customer[];
}

const initialState: CustomerListState = {
  customers: DUMMY_CUSTOMERS,
};

const sliceCustomerList = createSlice({
  name: 'customerList',
  initialState,
  reducers: {
    // Could add reducers like addCustomer, removeCustomer if needed later
  },
});

export const reducerCustomerList = sliceCustomerList.reducer;
