import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type ApplicantProfileRequest = {
  relation_id: number;
  applicant_type: 'Applicant' | 'Co-Applicant';
};

export type ApplicantProfileResponse = {
  statusCode: number;
  message: string;
  data: any; 
};

interface ApplicantProfileState {
  isLoading: boolean;
  response?: ApplicantProfileResponse;
  error?: string;
}

const initialState: ApplicantProfileState = {
  isLoading: false,
  response: undefined,
  error: '',
};

const sliceApplicantProfile = createSlice({
  name: 'sliceCaApplicantProfile',
  initialState,
  reducers: {
    fetchCaApplicantProfile(state, _action: PayloadAction<ApplicantProfileRequest>) {
      state.isLoading = true;
      state.error = '';
    },
    fetchedCaApplicantProfile(state, action: PayloadAction<ApplicantProfileResponse>) {
      state.isLoading = false;
      state.response = action.payload;
      state.error = '';
    },
    errorFetchingCaApplicantProfile(state, action: PayloadAction<string>) {
      state.isLoading = false;
      state.error = action.payload;
    },
    clearCaApplicantProfile(state) {
      state.isLoading = false;
      state.response = undefined;
      state.error = '';
    },
  },
});

export const reducerCaApplicantProfile = sliceApplicantProfile.reducer;

export const {
  fetchCaApplicantProfile,
  fetchedCaApplicantProfile,
  errorFetchingCaApplicantProfile,
  clearCaApplicantProfile,
} = sliceApplicantProfile.actions;

export type ApplicantProfileActions =
  | ReturnType<typeof fetchCaApplicantProfile>
  | ReturnType<typeof fetchedCaApplicantProfile>
  | ReturnType<typeof errorFetchingCaApplicantProfile>
  | ReturnType<typeof clearCaApplicantProfile>;
