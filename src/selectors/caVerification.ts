import { createSelector } from '@reduxjs/toolkit';
import { rootState } from '@services/redux/rootState';

const slice = (s: rootState) => s.reducerCaMobileVerification;

export const selectActiveCaId = (s: rootState) => slice(s).activeCaId;

export const selectCaById = (id?: number | null) =>
  createSelector(slice, (st) => (id ? st.byId[id] : undefined));

export const selectActiveCa = createSelector(slice, (st) =>
  st.activeCaId ? st.byId[st.activeCaId] : undefined
);

// Useful extras
export const selectAllCoApplicants = createSelector(slice, (st) =>
  Object.values(st.byId)
);

export const selectMobileOtpIsLoading = (s: rootState) => slice(s).isLoading;
export const selectMobileOtpError = (s: rootState) => slice(s).error;
