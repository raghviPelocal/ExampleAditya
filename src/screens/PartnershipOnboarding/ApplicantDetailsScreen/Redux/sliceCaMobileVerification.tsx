import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import {
  InitialStateMobileVerification,
  MobileVerificationResponse,
  CaRow,
} from '../Constants/constants';

const initialState: InitialStateMobileVerification = {
  isLoading: false,
  verificationData: undefined,
  error: '',

  // Option B state
  activeCaId: null,
  byId: {},
};

const sliceMobileVerification = createSlice({
  name: 'sliceCaMobileVerification',
  initialState,
  reducers: {
    fetchCaMobileOtp(state, _action: PayloadAction<{ lead_id: number; mobile: number }>) {
      state.isLoading = true;
      state.error = '';
      // do not clear byId here; you may want to keep cache if needed
    },

    fetchedCaMobileOtp(state, action: PayloadAction<MobileVerificationResponse>) {
      state.isLoading = false;
      state.verificationData = action.payload;
      state.error = '';

      const resp = action.payload?.data?.response as unknown;
      const rows: CaRow[] = Array.isArray(resp) ? resp : resp ? [resp as CaRow] : [];

      // Normalize into byId
      rows.forEach((r) => {
        if (r?.id != null) {
          state.byId[r.id] = { ...state.byId[r.id], ...r };
        }
      });

      // Pick first row as active by default (customize if needed)
      state.activeCaId = rows[0]?.id ?? null;
    },

    errorFetchingCaMobileOtp(state, action: PayloadAction<string>) {
      state.isLoading = false;
      state.error = action.payload;
    },

    clearCaMobileVerificationData(state) {
      state.isLoading = false;
      state.verificationData = undefined;
      state.error = '';

      // Clear Option B caches if you want a full reset
      state.activeCaId = null;
      state.byId = {};
    },

    // allow user to switch active co-applicant
    setActiveCaId(state, action: PayloadAction<number | null>) {
      state.activeCaId = action.payload;
    },
  },
});

export const reducerCaMobileVerification = sliceMobileVerification.reducer;

export const {
  fetchCaMobileOtp,
  fetchedCaMobileOtp,
  errorFetchingCaMobileOtp,
  clearCaMobileVerificationData,
  setActiveCaId,
} = sliceMobileVerification.actions;

export type MobileVerificationActions =
  | ReturnType<typeof fetchCaMobileOtp>
  | ReturnType<typeof fetchedCaMobileOtp>
  | ReturnType<typeof errorFetchingCaMobileOtp>
  | ReturnType<typeof clearCaMobileVerificationData>
  | ReturnType<typeof setActiveCaId>;
