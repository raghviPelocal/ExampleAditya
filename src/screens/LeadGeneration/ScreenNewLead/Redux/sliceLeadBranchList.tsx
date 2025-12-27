import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {
  initialStateLeadBranch,
  LeadBranchResponse,
  PayloadLeadBranch,
  PayloadUserData,
  UserDataResponse,
} from '../Constants/constants';

const initialState: initialStateLeadBranch = {
  isLoadingLeadBranch: false,
  leadBranchData: undefined,
  leadBranchError: '',
  isLoadingUserData: false,
  userData: undefined,
  userDataError: '',
};

const sliceBranchLead = createSlice({
  name: 'sliceBranchLead',
  initialState,
  reducers: {
    fetchBranch(state, _action: PayloadAction<PayloadLeadBranch>) {
      return {
        ...state,
        isLoadingLeadBranch: true,
        leadBranchError: '',
      };
    },
    fetchedBranch(state, action: PayloadAction<LeadBranchResponse>) {
      return {
        ...state,
        isLoadingLeadBranch: false,
        leadBranchData: action.payload,
      };
    },
    errorFetchBranch(state, action: PayloadAction<LeadBranchResponse>) {
      return {
        ...state,
        isLoadingLeadBranch: false,
        leadBranchError: action.payload.message,
      };
    },
    clearBranchData(state) {
      return {
        ...state,
        isLoadingLeadBranch: false,
        leadBranchData: undefined,
        leadBranchError: '',
      };
    },
    fetchUserData(state, _action: PayloadAction<PayloadUserData>) {
      return {
        ...state,
        isLoadingUserData: true,
        userDataError: '',
      };
    },
    fetchedUserData(state, action: PayloadAction<UserDataResponse>) {
      return {
        ...state,
        isLoadingUserData: false,
        userData: action.payload,
      };
    },
    errorFetchUserData(state, action: PayloadAction<UserDataResponse>) {
      return {
        ...state,
        isLoadingUserData: false,
        userDataError: action?.payload?.message,
      };
    },
    clearUserData(state) {
      return {
        ...state,
        isLoadingUserData: false,
        userData: undefined,
        userDataError: '',
      };
    },
  },
});

export const reducerLeadBranch = sliceBranchLead.reducer;
export const {
  fetchBranch,
  fetchedBranch,
  errorFetchBranch,
  clearBranchData,
  fetchUserData,
  fetchedUserData,
  errorFetchUserData,
  clearUserData,
} = sliceBranchLead.actions;

export type LeadBranchActions =
  | ReturnType<typeof fetchBranch>
  | ReturnType<typeof fetchedBranch>
  | ReturnType<typeof clearBranchData>
  | ReturnType<typeof errorFetchBranch>
  | ReturnType<typeof fetchUserData>
  | ReturnType<typeof fetchedUserData>
  | ReturnType<typeof clearUserData>
  | ReturnType<typeof errorFetchUserData>;
