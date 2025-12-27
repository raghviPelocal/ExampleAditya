import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { CoApplicantForm } from '../Constants/constants';
import { fetchedCaMobileOtp } from './sliceCaMobileVerification';

type FormsState = {
  // temp drafts before we know ca_id
  draftsByTempKey: Record<string, CoApplicantForm>;
  // finalized forms by ca_id after OTP success
  byId: Record<number, CoApplicantForm>;
};

const initialState: FormsState = {
  draftsByTempKey: {},
  byId: {},
};

/**
 * Build a deterministic temporary key before we know ca_id.
 * Using lead_id + mobile is usually enough. If your system allows same mobile
 * across different co-applicants for the same lead, include email too.
 */
export const buildTempKey = (lead_id: number | string, mobile: string, email?: string) => {
  const lid = String(lead_id).trim();
  const m = String(mobile).trim();
  const e = (email ?? '').trim();
  return e ? `${lid}:${m}:${e}` : `${lid}:${m}`;
};

const sliceCoApplicantForm = createSlice({
  name: 'sliceCoApplicantForm',
  initialState,
  reducers: {
    saveDraftForm(
      state,
      action: PayloadAction<{ tempKey: string; form: CoApplicantForm }>
    ) {
      state.draftsByTempKey[action.payload.tempKey] = action.payload.form;
    },
    clearDraftForm(state, action: PayloadAction<{ tempKey: string }>) {
      delete state.draftsByTempKey[action.payload.tempKey];
    },
    upsertFormByCaId(
      state,
      action: PayloadAction<{ ca_id: number; form: Partial<CoApplicantForm> }>
    ) {
      const prev = state.byId[action.payload.ca_id] ?? ({} as CoApplicantForm);
      state.byId[action.payload.ca_id] = { ...prev, ...action.payload.form };
    },
    resetForms(state) {
      state.draftsByTempKey = {};
      state.byId = {};
    },
  },
  extraReducers: (builder) => {
  builder.addCase(fetchedCaMobileOtp, (state, action) => {
    const res = action.payload;
    const ok = res?.statusCode === 200 && res?.data?.status === true;
    if (!ok) return;

    const resp = res?.data?.response;
    const rows = Array.isArray(resp) ? resp : resp ? [resp] : [];

    const apiMobile = String(res?.data?.mobile ?? '').trim();

    rows.forEach((row: any) => {
      const ca_id = row?.id;
      if (!ca_id) return;

      const leadIdStr = String(row?.lead_id ?? '').trim();
      const emailFromRow = (row?.email ?? '').trim() || undefined;

      // Build the base and candidates:
      const base = `${leadIdStr}:${apiMobile}`;
      const candidates = [
        base,                               // 613:9958718989
        emailFromRow ? `${base}:${emailFromRow}` : undefined, // 613:9958718989:user@x.com
      ].filter(Boolean) as string[];

      // Try exact matches first
      let foundKey = candidates.find(k => state.draftsByTempKey[k]);

      // Fallback: any draft whose key starts with `${lead_id}:${mobile}` (ignores email part)
      if (!foundKey) {
        foundKey = Object.keys(state.draftsByTempKey).find(k => k.startsWith(`${base}:`));
      }

      if (!foundKey) return;

      const draft = state.draftsByTempKey[foundKey];
      state.byId[ca_id] = { ...(state.byId[ca_id] || {}), ...draft };
      delete state.draftsByTempKey[foundKey];
    });
  });
},

});

export const reducerCoApplicantForm = sliceCoApplicantForm.reducer;
export const { saveDraftForm, clearDraftForm, upsertFormByCaId, resetForms } =
  sliceCoApplicantForm.actions;
