import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type CreateLeadPayload = {
 first_name: string;
 last_name: string;
 mobile_no: string;
 email: string;
 product?: number;
 varient?: number;
 loan_amount?: number;
 sub_varient?: number;
 pincode: number;
 city: string;
 disbursed_date: string;   
 property: string;         
 branch_code?: string;
 rm_name?: string;
 partner_code?: string;
 user_login_id?: string;
 diy?: boolean
};

type LeadDraftState = {
 data: Partial<CreateLeadPayload> | null;
 savedAt?: number;
};

const initialState: LeadDraftState = {
 data: null,
};

const sliceLeadDraft = createSlice({
 name: 'leadDraft',
 initialState,
 reducers: {
   setLeadDraft(state, action: PayloadAction<Partial<CreateLeadPayload>>) {
     state.data = { ...(state.data ?? {}), ...action.payload };
     state.savedAt = Date.now();
   },
   replaceLeadDraft(state, action: PayloadAction<Partial<CreateLeadPayload> | null>) {
     state.data = action.payload;
     state.savedAt = action.payload ? Date.now() : undefined;
   },
   clearLeadDraft(state) {
     state.data = null;
     state.savedAt = undefined;
   },
 },
});

export const reducerLeadDraft = sliceLeadDraft.reducer;
export const { setLeadDraft, replaceLeadDraft, clearLeadDraft } = sliceLeadDraft.actions;