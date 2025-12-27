import { createSelector } from '@reduxjs/toolkit';
import { rootState } from '@services/redux/rootState';
import { selectActiveCaId } from './caVerification';

const formsSlice = (s: rootState) => s.reducerCoApplicantForm;

export const selectFormByCaId = (ca_id?: number | null) =>
  createSelector(formsSlice, (st) => (ca_id ? st.byId[ca_id] : undefined));

export const selectDraftByTempKey = (tempKey: string) =>
  createSelector(formsSlice, (st) => st.draftsByTempKey[tempKey]);

export const selectActiveCaForm = createSelector(
  formsSlice,
  selectActiveCaId,
  (st, ca_id) => (ca_id ? st.byId[ca_id] : undefined)
);
