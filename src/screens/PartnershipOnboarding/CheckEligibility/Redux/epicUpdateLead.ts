import { Observable, from } from 'rxjs';
import { catchError, debounceTime, filter, map, mergeMap, of, takeUntil } from 'rxjs';
import {
  fetchUpdateLead,
  fetchedUpdateLead,
  errorFetchingUpdateLead,
  UpdateLeadActions,
  UpdateLeadRequest,
  UpdateLeadResponse,
} from './sliceUpdateLeadRequest'
import { makePatchRequest } from '@services/network/interceptor'; // same place you use makePostRequest

// Single purpose API caller
async function _sendUpdateLead(data: UpdateLeadRequest): Promise<UpdateLeadResponse> {
  const url = `https://finversedev.adityabirlacapital.com/api/v1/partner-ship/update-lead/${data.lead_id}`;
  const body = {
    first_name: data.first_name,
    middle_name: data.middle_name,
    last_name: data.last_name || '',
    email: data.email,
    product: data.product,
    varient: data.varient,
    sub_varient: data.sub_varient,
    pincode: data.pincode,
    digipin: data.digipin,
    status: data.status,
    pan_number: data.pan_number,
    dob: data.dob,
    gender: data.gender,
    prospect_type: data.prospect_type,
    is_existing_customer: data.is_existing_customer,
    preferred_communication: data.preferred_communication,
  };
  // if (body.prospect_type) {
  //   body.prospect_type = String(body.prospect_type).toLowerCase();
  // }
  const res = await makePatchRequest<UpdateLeadResponse>(url, body);
  return res.data;
}

export const epicUpdateLead = (actions$: Observable<UpdateLeadActions>) =>
  actions$.pipe(
    filter(fetchUpdateLead.match),
    debounceTime(250),
    map(a => a.payload),
    mergeMap((payload: UpdateLeadRequest) =>
      from(_sendUpdateLead(payload)).pipe(
        mergeMap((res: UpdateLeadResponse) => {
          if (res?.statusCode === 200) {
            return of(fetchedUpdateLead(res));
          }
          return of(errorFetchingUpdateLead(res?.message || 'Failed to update lead'));
        }),
        takeUntil(actions$.pipe(filter(fetchUpdateLead.match))),
        catchError((err: any) => of(errorFetchingUpdateLead(err?.message || 'API Error')))
      )
    )
  );