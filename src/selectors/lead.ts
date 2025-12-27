// selectors/lead.ts
import { rootState } from '@services/redux/rootState';
import { selectActiveCa } from './caVerification'

export const selectCanonicalLeadId = (s: rootState): number | undefined => {
  const fromActiveCa = selectActiveCa(s)?.lead_id;

  const fromAddUpdate = s.reducerCaAddUpdateDetails?.response?.data?.lead_id;

  const fromCaMobile = (() => {
    const resp = s.reducerCaMobileVerification?.verificationData?.data?.response;
    const row = Array.isArray(resp) ? resp?.[0] : resp;
    return row?.lead_id;
  })();

  const fromLegacy = s.reducerMobileOtpVerification?.verificationData?.data?.leadData?.id;

  const id =
    fromActiveCa ??
    fromAddUpdate ??
    fromCaMobile ??
    fromLegacy;

  return id ? Number(id) : undefined;
};
