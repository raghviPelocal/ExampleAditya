import {
  Observable,
  catchError,
  debounceTime,
  filter,
  from,
  map,
  mergeMap,
  of,
  takeUntil,
} from 'rxjs';

import {makePostRequest} from '@services/network/interceptor';
import {Configs} from '@services/network/Config';
import {
  PaymentGatewayActions,
  errorFetchingPaymentLink,
  errorFetchingPaymentStatus,
  errorSendingPaymentLink,
  fetchPaymentLink,
  fetchPaymentStatus,
  fetchedPaymentLink,
  fetchedPaymentStatus,
  sendPaymentLink,
  sendedPaymentLink,
} from './slicepaymentLink';
import {
  PaymentLinkResponse,
  PaymentSendLinkResponse,
  PaymentStatusResponse,
  SendLinkRequest,
} from '../Constants/constants';

async function _getPaymentLink(leadId: number): Promise<PaymentLinkResponse> {
  const url = `${Configs.checkEligibility.paymentGateway.getPaymentLink}`;
  const result = await makePostRequest<PaymentLinkResponse>(url, {
    lead_id: leadId,
    source: 'App',
  });

  return result.data;
}

export const epicGetPaymentLink = (
  action$: Observable<PaymentGatewayActions>,
) =>
  action$.pipe(
    filter(fetchPaymentLink.match),
    debounceTime(250),
    map(x => x.payload),
    mergeMap(leadId => {
      return from(_getPaymentLink(leadId)).pipe(
        mergeMap((res: PaymentLinkResponse) => {
          if (res?.statusCode === 200) {
            return of(fetchedPaymentLink(res));
          }
          return of(errorFetchingPaymentLink(res));
        }),
        takeUntil(action$.pipe(filter(fetchPaymentLink.match))),
        catchError((error: PaymentLinkResponse) => {
          return of(errorFetchingPaymentLink(error));
        }),
      );
    }),
  );

async function _getPaymentStatus(
  pl_order_id: string,
): Promise<PaymentStatusResponse> {
  const url = `${Configs.checkEligibility.paymentGateway.paymentStatus}`;
  const result = await makePostRequest<PaymentStatusResponse>(url, {
    pl_order_id: pl_order_id,
  });
  return result.data;
}

export const epicGetPaymentStatus = (
  action$: Observable<PaymentGatewayActions>,
) =>
  action$.pipe(
    filter(fetchPaymentStatus.match),
    debounceTime(250),
    map(x => x.payload),
    mergeMap(pl_order_id => {
      return from(_getPaymentStatus(pl_order_id)).pipe(
        mergeMap((res: PaymentStatusResponse) => {
          if (res?.statusCode === 200) {
            return of(fetchedPaymentStatus(res));
          }
          return of(errorFetchingPaymentStatus(res));
        }),
        takeUntil(action$.pipe(filter(fetchPaymentStatus.match))),
        catchError((error: PaymentStatusResponse) => {
          return of(errorFetchingPaymentStatus(error));
        }),
      );
    }),
  );

async function _sendPaymentStatus(
  data: SendLinkRequest,
): Promise<PaymentSendLinkResponse> {
  const url = `${Configs.checkEligibility.paymentGateway.sendPaymentLink}`;
  const result = await makePostRequest<PaymentSendLinkResponse>(url, data);
  return result.data;
}

export const epicSendPaymentStatus = (
  action$: Observable<PaymentGatewayActions>,
) =>
  action$.pipe(
    filter(sendPaymentLink.match),
    debounceTime(250),
    map(x => x.payload),
    mergeMap(data => {
      return from(_sendPaymentStatus(data)).pipe(
        mergeMap((res: PaymentSendLinkResponse) => {
          if (res?.statusCode === 200) {
            return of(sendedPaymentLink(res));
          }
          return of(errorSendingPaymentLink(res));
        }),
        takeUntil(action$.pipe(filter(sendPaymentLink.match))),
        catchError((error: PaymentSendLinkResponse) => {
          return of(errorSendingPaymentLink(error));
        }),
      );
    }),
  );
